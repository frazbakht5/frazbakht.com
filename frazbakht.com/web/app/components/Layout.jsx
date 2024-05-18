import React from "react";
import { Layout, Flex } from "antd";
const { Header, Footer, Content , Breadcrumb} = Layout;

function Layout() {
  return (
    <div>
      <Flex gap="middle" wrap="wrap">
        <Layout style={layoutStyle}>
          <Header style={headerStyle}>Header</Header>
          <Content style={contentStyle}>Content</Content>
          <Footer style={footerStyle}>Footer</Footer>
        </Layout>
      </Flex>
    </div>
  );
}

export default Layout;
