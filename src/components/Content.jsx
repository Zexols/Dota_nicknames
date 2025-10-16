import { Layout } from "antd";
import Generator from "./generator";
const contentStyle = {
  textAlign: "center",
  minHeight: "calc(100vh - 60px)",
  color: "#fff",
  backgroundColor: "#001529",
  
};
export default function Content() {
  return <Layout.Content style={contentStyle}><Generator/></Layout.Content>;
}
