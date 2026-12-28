
const LinkComponent = ({ className, imgSrc, title }) => {
  return (
    <>
      <div className={className}>
        <img src={imgSrc} alt="Daily Deal" />
        <title>{title}</title>
      </div>
    </>
  );
};

export default LinkComponent;
