import React, { useState, useEffect, useRef } from 'react';
import styles from './customsPrice.module.css'
import { Carousel, Card, Button, Modal, Table } from 'antd';
import { useTranslation } from 'react-i18next';


function CustomsPrice() {

  const { t } = useTranslation();

  const columns = [
    {
      title: "#",
      dataIndex: "number",
      key: "number",
      width: "5%",
      align: "center",
    },
    {
      title: t("column1"),
      dataIndex: "name",
      key: "name",
    },
    {
      title: t("column2"),
      dataIndex: "corridor",
      key: "corridor",
    },
    {
      title: t("column3"),
      dataIndex: "price",
      key: "price",
      align: "center",
    },
  ];

  const data = [
    {
      key: "1",
      number: 1,
      name: t("table1"),
      corridor: "",
      price: "120₾",
    },
    {
      key: "2",
      number: 2,
      name: t("table2"),
      corridor: "",
      price: "50₾",
    },
    {
      key: "3",
      number: 3,
      name: t("table3"),
      corridor: "",
      price: "10₾",
    },
    {
      key: "4",
      number: 4,
      name: t("table7"),
      corridor: "",
      price: "",
    },
  ];

      const [scrolling, setScrolling] = useState(false);
      const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
    
      useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth <= 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
      }, []);
    

    return ( 
        <div className={styles.customsPrice} id='offers'>
          <h1 className={styles.title}>{t("offersTitle")}</h1>
          <div className={styles.containerTable}>
            <Table
              columns={columns}
              dataSource={data}
              pagination={false}
              bordered
              rowClassName={(record, index) =>
                index % 2 === 0 ? "table-row-light" : "table-row-dark"
              }
            />
          </div>
          <p className={styles.warning}>{t("warning")}</p>
        </div> 
    );
}

export default CustomsPrice;