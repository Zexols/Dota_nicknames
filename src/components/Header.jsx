import { Layout } from "antd";
const headerStyle = {
  color: "#fff",
  backgroundColor: "#2f3941ff",
  height: "60px",
  lineHeight: "60px",
  textAlign: "center",
  fontSize: "24px",
  fontWeight: "bold",
};
export default function Header() {
  return (
    <Layout.Header style={headerStyle}>
      Made by <a href="https://github.com/Zexols">Zexols</a>
    </Layout.Header>
  );
}
