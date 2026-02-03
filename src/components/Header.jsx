import ThreeDotMenu from "./ThreeDotMenu";

export default function Header() {
  return (
    <div className="header">
      <div className="logo">GroupDa</div>

      <div className="header-actions">
        <ThreeDotMenu />
      </div>
    </div>
  );
}
