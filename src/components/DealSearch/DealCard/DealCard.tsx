import styles from "./DealCard.module.css";
import type { Deal, Store } from "../../../api/cheapshark/schemas";
import Button from "../../Button/Button";

type DealCardProps = Deal & { store: Store };

function DealCard({
  id,
  title,
  thumbnail,
  dealID,
  isOnSale,
  normalPrice,
  salePrice,
  store,
}: DealCardProps) {
  return (
    <div className={styles.dealCard}>
      <div className={styles.thumbnailContainer}>
        {thumbnail && (
          <img className={styles.thumbnail} src={thumbnail} alt="" />
        )}
      </div>
      <div className={styles.details}>
        <div className={styles.heading}>
          <h3 className={styles.title}>{title}</h3>
        </div>
        <footer className={styles.footer}>
          <div className={styles.meta}>
            <span className={styles.shop}>Steam &middot; 2024</span>
            <span className={styles.rating}>
              <span className={styles.ratingShop}>{store.name}</span>
              <span className={styles.ratingScore}>86%</span>
            </span>
          </div>
          <div className={styles.prices}>
            <span className={styles.currentPrice}>
              ${isOnSale ? salePrice : normalPrice}
            </span>
            {isOnSale && (
              <span className={styles.oldPrice}>${normalPrice}</span>
            )}
          </div>
          <Button className={styles.addButton} variant="secondary">
            + Add to backlog
          </Button>
        </footer>
      </div>
    </div>
  );
}

export default DealCard;
