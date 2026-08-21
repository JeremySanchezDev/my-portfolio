interface Props {
  className?: string;
}

const PowerBIIcon: React.FC<Props> = ({ className = "" }) => (
  <svg
    className={className}
    viewBox="0 0 32 32"
    width="100%"
    height="100%"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect x="21" y="4" width="7" height="24" rx="2" fill="#E6AD10" />
    <rect x="12.5" y="10" width="7" height="18" rx="2" fill="#F2C811" />
    <rect x="4" y="16" width="7" height="12" rx="2" fill="#F7D858" />
  </svg>
);

export { PowerBIIcon };
