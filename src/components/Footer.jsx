import { Layout } from "antd";

const footerStyle = {
  color: "#fff",
  backgroundColor: "#2f3941ff",
  height: "80px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "14px",
  fontWeight: "bold",
};

const linkListStyle = {
  display: "flex",
  gap: "30px",
  listStyle: "none",
  padding: 0,
  margin: 0,
};

const linkStyle = {
  color: "#fff",
  textDecoration: "none",
  transition: "0.3s",
};

export default function Footer() {
  return (
    <Layout.Footer style={footerStyle}>
      <ul style={linkListStyle}>
        <li>
          <a href="https://discord.gg/AG6Z5awuXQ" style={linkStyle}>
            Discord
          </a>
        </li>
        <li>
          <a href="https://steamcommunity.com/id/Artfumi/" style={linkStyle}>
            Steam
          </a>
        </li>
        <li>
          <a href="https://github.com/Zexols" style={linkStyle}>
            Github
          </a>
        </li>
        <li>
          <a href="https://www.tiktok.com/@zexols8" style={linkStyle}>
            Tiktok
          </a>
        </li>
      </ul>
    </Layout.Footer>
  );
}
