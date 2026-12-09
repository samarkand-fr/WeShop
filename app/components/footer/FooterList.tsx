interface FooterListProps {
  children: React.ReactNode;
}

const FooterList: React.FC<FooterListProps> = ({ children }) => {
  return <div className="flex w-full flex-col gap-2.5">{children}</div>;
};

export default FooterList;
