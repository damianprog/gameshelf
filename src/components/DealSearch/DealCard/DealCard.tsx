import styles from "./DealCard.module.css";
import type { Deal } from "../../../api/cheapshark/schemas";

type DealCardProps = Deal;

function DealCard({
  id,
  title,
  thumbnail,
  dealID,
  isOnSale,
  normalPrice,
  salePrice,
  storeID,
}: DealCardProps) {
  return <div className={styles.dealCard}></div>;
}

export default DealCard;
