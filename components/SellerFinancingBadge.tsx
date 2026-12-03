import styles from "./SellerFinancingBadge.module.css";

type Props = {
  label?: string;
  placement: "card" | "detail";
};

export default function SellerFinancingBadge({ label, placement }: Props) {
  if (!label) return null;
  return <div className={`${styles.badge} ${styles[placement]}`}>{label}</div>;
}
