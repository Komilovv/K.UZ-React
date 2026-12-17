import { useCallback, useEffect, useState } from "react";
import { Box, Button, CircularProgress, Container, Stack, Tab, Tabs } from "@mui/material";
import { Navigate, useLocation } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { OrderStatus } from "../../../lib/enums/order.enum";
import type { Order, OrderUpdateInput } from "../../../lib/types/order";
import type { RootState } from "../../store";
import type { TFunction } from "i18next";
import type { OrderItem } from "../../../lib/types/order";
import type { Product } from "../../../lib/types/product";
import "../../../lib/orderTranslations";
import { formatPrice } from "../../../lib/format";
import { serverApi } from "../../../lib/config";
import { sweetErrorHandling, sweetTopSuccessAlert } from "../../../lib/sweetAlert";
import OrderService from "../../services/OrderService";
import { useGlobals } from "../../hooks/useGlobals";
import { setFinishedOrders, setPausedOrders, setProcessOrders } from "./slice";
import OrdersSidebar from "./OrdersSidebar";
import "../../../css/orders.css";
import "../../../css/ordersSide.css";

type OrderTab = "PAUSE" | "PROCESS" | "FINISH";

export default function OrdersPage() {
    const dispatch = useDispatch();
    const { authMember } = useGlobals();
    const { t, i18n } = useTranslation();
    const location = useLocation();
    const [activeTab, setActiveTab] = useState<OrderTab>("PAUSE");
    const [loading, setLoading] = useState(true);
    const [busyOrderId, setBusyOrderId] = useState<string | null>(null);

    const loadOrders = useCallback(async () => {
        try {
            const service = new OrderService();
            const baseInquiry = { page: 1, limit: 100 };
            const [paused, processing, finished] = await Promise.all([
                service.getMyOrders({ ...baseInquiry, orderStatus: OrderStatus.PAUSE }),
                service.getMyOrders({ ...baseInquiry, orderStatus: OrderStatus.PROCESS }),
                service.getMyOrders({ ...baseInquiry, orderStatus: OrderStatus.FINISH }),
            ]);
            dispatch(setPausedOrders(paused));
            dispatch(setProcessOrders(processing));
            dispatch(setFinishedOrders(finished));
        } catch (err) {
            sweetErrorHandling(err);
        } finally {
            setLoading(false);
        }
    }, [dispatch]);

    useEffect(() => {
        if (authMember) void loadOrders();
    }, [authMember, loadOrders, location.key]); // key: reload after a new order

    const updateOrder = async (orderId: string, orderStatus: OrderStatus, successMessage: string) => {
        if (!authMember || busyOrderId) return;
        setBusyOrderId(orderId);
        try {
            const input: OrderUpdateInput = { orderId, orderStatus };
            await new OrderService().updateOrder(input);
            await loadOrders();
            await sweetTopSuccessAlert(successMessage);
            if (orderStatus === OrderStatus.PROCESS) setActiveTab("PROCESS");
            if (orderStatus === OrderStatus.FINISH) setActiveTab("FINISH");
        } catch (err) {
            sweetErrorHandling(err);
        } finally {
            setBusyOrderId(null);
        }
    };

    if (!authMember) return <Navigate to="/" replace />;

    const currency = (amount: number) => formatPrice(amount);
    const labels: Record<OrderTab, string> = {
        PAUSE: t("ordersPaused"),
        PROCESS: t("ordersInProcess"),
        FINISH: t("ordersFinished"),
    };

    return (
        <main className="orders-page">
            <Container maxWidth="lg">
                <Box className="orders-heading">
                    <Box>
                        <p className="orders-eyebrow">{t("myPage")}</p>
                        <h1>{t("ordersTitle")}</h1>
                        <p className="orders-subtitle">{t("ordersSubtitle")}</p>
                    </Box>
                </Box>

                <Box className="orders-layout">
                    <Box className="orders-main">
                    <Tabs
                        value={activeTab}
                        onChange={(_, value: OrderTab) => setActiveTab(value)}
                        className="orders-tabs"
                        variant="scrollable"
                        scrollButtons="auto"
                        aria-label={t("ordersTitle")}
                    >
                        <Tab value="PAUSE" label={labels.PAUSE} />
                        <Tab value="PROCESS" label={labels.PROCESS} />
                        <Tab value="FINISH" label={labels.FINISH} />
                    </Tabs>

                    {loading ? (
                        <Stack className="orders-loading">
                            <CircularProgress />
                        </Stack>
                    ) : (
                        <Stack className="orders-list">
                            {activeTab === "PAUSE" && (
                                <OrderList
                                    emptyText={t("ordersEmptyPaused")}
                                    busyOrderId={busyOrderId}
                                    currency={currency}
                                    onCancel={(id) => {
                                        if (window.confirm(t("confirmCancel")))
                                            updateOrder(id, OrderStatus.DELETE, t("orderCancelled"));
                                    }}
                                    onPay={(id) => updateOrder(id, OrderStatus.PROCESS, t("orderPaymentConfirmed"))}
                                    t={t}
                                    language={i18n.language}
                                    imageBase={serverApi}
                                />
                            )}
                            {activeTab === "PROCESS" && (
                                <ProcessOrderList
                                    emptyText={t("ordersEmptyProcess")}
                                    busyOrderId={busyOrderId}
                                    onReceive={(id) => updateOrder(id, OrderStatus.FINISH, t("orderReceived"))}
                                    t={t}
                                    language={i18n.language}
                                    imageBase={serverApi}
                                    currency={currency}
                                />
                            )}
                            {activeTab === "FINISH" && (
                                <FinishedOrderList
                                    emptyText={t("ordersEmptyFinished")}
                                    t={t}
                                    language={i18n.language}
                                    imageBase={serverApi}
                                    currency={currency}
                                />
                            )}
                        </Stack>
                    )}
                    </Box>
                    <OrdersSidebar />
                </Box>
            </Container>
        </main>
    );
}

// The three lists read their own data from the page-level Redux state.
interface ListProps {
    emptyText: string;
    busyOrderId: string | null;
    t: TFunction;
    language: string;
    imageBase: string;
    currency: (amount: number) => string;
}

function OrderItems({ order, language, imageBase, currency }: {
    order: Order; language: string; imageBase: string; currency: (amount: number) => string;
}) {
    const { t } = useTranslation();
    const products = order.productData ?? [];
    const date = new Intl.DateTimeFormat(language, { dateStyle: "medium", timeStyle: "short" }).format(new Date(order.createdAt));

    return (
        <>
            <Box className="orders-card-top">
                <span>{date}</span>
                <span className="orders-reference">#{order._id.slice(-8).toUpperCase()}</span>
            </Box>
            <Box className="orders-items">
                {(order.orderItems ?? []).map((item: OrderItem) => {
                    const product = products.find((entry: Product) => entry._id === item.productId);
                    const image = product?.productImages?.[0];
                    return (
                        <Box className="orders-item" key={item._id}>
                            {image ? (
                                <img src={`${imageBase}/${image}`} alt={product?.productName ?? ""} />
                            ) : (
                                <Box className="orders-item-placeholder" />
                            )}
                            <Box className="orders-item-info">
                                <strong>{product?.productName ?? "Product"}</strong>
                                <span>{currency(item.itemPrice)} × {item.itemQuantity}</span>
                            </Box>
                            <strong className="orders-item-total">{currency(item.itemPrice * item.itemQuantity)}</strong>
                        </Box>
                    );
                })}
            </Box>
            <Box className="orders-summary">
                <span>{t("items")}</span>
                <span dir="ltr">{currency(order.orderTotal - order.orderDelivery)}</span>
                <span>{t("deliveryFee")}</span>
                <span dir="ltr">{currency(order.orderDelivery)}</span>
                <strong>{t("total")}</strong>
                <strong dir="ltr">{currency(order.orderTotal)}</strong>
            </Box>
        </>
    );
}

function EmptyOrders({ text }: { text: string }) {
    return (
        <Box className="orders-empty">
            <span className="orders-empty-heart">♡</span>
            <p>{text}</p>
        </Box>
    );
}

function OrderList({ emptyText, busyOrderId, onCancel, onPay, t, language, imageBase, currency }: {
    emptyText: string; busyOrderId: string | null;
    onCancel: (id: string) => void; onPay: (id: string) => void; t: TFunction; language: string;
    imageBase: string; currency: (amount: number) => string;
}) {
    const list = useSelector((state: RootState) => state.ordersPage.pausedOrders);
    if (!list.length) return <EmptyOrders text={emptyText} />;
    return <>{list.map((order) => (
        <Box className="orders-card" key={order._id}>
            <OrderItems order={order} language={language} imageBase={imageBase} currency={currency} />
            <Box className="orders-actions">
                <Button className="orders-cancel" disabled={Boolean(busyOrderId)} onClick={() => onCancel(order._id)}>
                    {busyOrderId === order._id ? t("loading") : t("cancelOrder")}
                </Button>
                <Button className="orders-pay" disabled={Boolean(busyOrderId)} onClick={() => onPay(order._id)}>
                    {busyOrderId === order._id ? t("loading") : t("payOrder")}
                </Button>
            </Box>
        </Box>
    ))}</>;
}

function ProcessOrderList({ emptyText, busyOrderId, onReceive, t, language, imageBase, currency }: ListProps & {
    onReceive: (id: string) => void;
}) {
    const orders = useSelector((state: RootState) => state.ordersPage.processOrders);
    if (!orders.length) return <EmptyOrders text={emptyText} />;
    return <>{orders.map((order) => (
        <Box className="orders-card" key={order._id}>
            <OrderItems order={order} language={language} imageBase={imageBase} currency={currency} />
            <Box className="orders-actions">
                <span className="orders-status">{t("ordersInProcess")}</span>
                <Button className="orders-receive" disabled={Boolean(busyOrderId)} onClick={() => onReceive(order._id)}>
                    {busyOrderId === order._id ? t("loading") : t("receiveOrder")}
                </Button>
            </Box>
        </Box>
    ))}</>;
}

function FinishedOrderList({ emptyText, t, language, imageBase, currency }: Omit<ListProps, "busyOrderId">) {
    const orders = useSelector((state: RootState) => state.ordersPage.finishedOrders);
    if (!orders.length) return <EmptyOrders text={emptyText} />;
    return <>{orders.map((order) => (
        <Box className="orders-card" key={order._id}>
            <OrderItems order={order} language={language} imageBase={imageBase} currency={currency} />
            <Box className="orders-actions">
                <span className="orders-status orders-status-finished">{t("ordersFinished")}</span>
            </Box>
        </Box>
    ))}</>;
}
