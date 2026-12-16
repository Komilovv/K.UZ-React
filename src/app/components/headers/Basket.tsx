import { useState } from "react";
import { Badge, Box, Button, IconButton, Menu, Stack } from "@mui/material";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlined";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import OrderService from "../../services/OrderService";
import { useGlobals } from "../../hooks/useGlobals";
import { DELIVERY_FEE, FREE_DELIVERY_FROM, serverApi } from "../../../lib/config";
import { formatPrice } from "../../../lib/format";
import { sweetErrorHandling, sweetTopSuccessAlert } from "../../../lib/sweetAlert";
import type { CartItem } from "../../../lib/types/search";
import "../../../css/basket.css";

export interface BasketProps {
    cartItems: CartItem[];
    onAdd: (item: CartItem) => void;
    onRemove: (item: CartItem) => void;
    onDelete: (item: CartItem) => void;
    onDeleteAll: () => void;
    setLoginOpen: (open: boolean) => void;
}

export default function Basket(props: BasketProps) {
    const { cartItems, onAdd, onRemove, onDelete, onDeleteAll, setLoginOpen } = props;
    const { t } = useTranslation();
    const { authMember } = useGlobals();
    const navigate = useNavigate();
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
    const [loading, setLoading] = useState(false);

    const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const itemsPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const delivery = itemsPrice < FREE_DELIVERY_FROM ? DELIVERY_FEE : 0;

    /** HANDLERS **/
    const handleClose = () => setAnchorEl(null);

    const handleOrder = async () => {
        try {
            if (!authMember) {
                handleClose();
                setLoginOpen(true);
                return;
            }
            setLoading(true);
            await new OrderService().createOrder(cartItems);
            onDeleteAll();
            handleClose();
            navigate("/orders");
            sweetTopSuccessAlert(t("orderCreated"));
        } catch (err) {
            console.log(err);
            handleClose();
            sweetErrorHandling(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <IconButton aria-label={t("basket")} onClick={(e) => setAnchorEl(e.currentTarget)}>
                <Badge badgeContent={count} className="basket-badge">
                    <ShoppingBagOutlinedIcon />
                </Badge>
            </IconButton>

            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
                <Box className="basket">
                    <h3 className="basket-title">{t("basket")}</h3>

                    {!cartItems.length && <p className="no-data">{t("emptyBasket")}</p>}

                    <Box className="basket-items">
                        {cartItems.map((item) => (
                            <Box key={item._id} className="basket-item">
                                <img src={`${serverApi}/${item.image}`} alt={item.name} />
                                <Box className="basket-info">
                                    <span>{item.name}</span>
                                    <strong dir="ltr">{formatPrice(item.price)}</strong>
                                    <Stack className="basket-quantity" dir="ltr">
                                        <IconButton size="small" aria-label="-" onClick={() => onRemove(item)}>
                                            <RemoveIcon fontSize="small" />
                                        </IconButton>
                                        <span>{item.quantity}</span>
                                        <IconButton
                                            size="small"
                                            aria-label="+"
                                            disabled={item.quantity >= item.left}
                                            onClick={() => onAdd({ ...item, quantity: 1 })}
                                        >
                                            <AddIcon fontSize="small" />
                                        </IconButton>
                                    </Stack>
                                </Box>
                                <IconButton aria-label={t("delete")} onClick={() => onDelete(item)}>
                                    <DeleteOutlineIcon />
                                </IconButton>
                            </Box>
                        ))}
                    </Box>

                    {cartItems.length > 0 && (
                        <>
                            <Box className="basket-summary">
                                <span>{t("items")}</span>
                                <span dir="ltr">{formatPrice(itemsPrice)}</span>
                                <span>{t("deliveryFee")}</span>
                                <span dir="ltr">{formatPrice(delivery)}</span>
                                <strong>{t("total")}</strong>
                                <strong dir="ltr">{formatPrice(itemsPrice + delivery)}</strong>
                            </Box>
                            <Button className="basket-order" disabled={loading} onClick={handleOrder}>
                                {t("order")}
                            </Button>
                            <Button className="basket-clear" onClick={onDeleteAll}>
                                {t("clear")}
                            </Button>
                        </>
                    )}
                </Box>
            </Menu>
        </>
    );
}
