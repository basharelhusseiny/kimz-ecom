const Heading = ({ children }: { children: React.ReactNode }) => {
  return (
    <div style={{ fontSize: "26px", fontWeight: "500", marginBottom: "14px" }}>
      {children}
    </div>
  );
};

export default Heading;
