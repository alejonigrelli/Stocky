import styled from "styled-components";
import { Document, Page, Text, View, StyleSheet, PDFViewer } from "@react-pdf/renderer";
import { SpinnerLoader, useEmpresaStore, useProductosStore } from "../../../index";
import { useQuery } from "@tanstack/react-query";

function StockBajoMinimo() {
  const { reportBajoMinimo } = useProductosStore();
  const { dataempresa } = useEmpresaStore();
  
  const { data, isLoading, error } = useQuery({
    queryKey: ["Reporte Stock Bajo Minimo", { _id_empresa: dataempresa?.id }],
    queryFn: () => reportBajoMinimo({ _id_empresa: dataempresa?.id }),
    enabled: !!dataempresa
  });

  if (isLoading) {
    return <SpinnerLoader />;
  }
  if (error) {
    return <span>Error... {error.message}</span>;
  }

  const styles = StyleSheet.create({
    page: { 
      padding: 40,
      backgroundColor: '#ffffff',
      fontFamily: 'Helvetica',
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      marginBottom: 30,
      borderBottomWidth: 1,
      borderBottomColor: '#e5e7eb',
      paddingBottom: 15,
    },
    title: {
      fontSize: 22,
      fontWeight: 'bold',
      color: '#dc2626', // Red for low stock warning
    },
    subtitle: {
      fontSize: 10,
      color: '#6b7280',
      marginTop: 4,
    },
    companyText: {
      fontSize: 12,
      fontWeight: 'bold',
      color: '#ef552b',
      textAlign: 'right',
    },
    dateText: {
      fontSize: 10,
      color: '#9ca3af',
      marginTop: 4,
      textAlign: 'right',
    },
    table: { 
      width: "100%", 
    },
    tableHeaderRow: {
      flexDirection: "row", 
      borderBottomWidth: 2,
      borderBottomColor: '#ef552b',
      paddingBottom: 8,
      marginBottom: 8,
      alignItems: "center" 
    },
    tableRow: { 
      flexDirection: "row", 
      borderBottomWidth: 1, 
      borderBottomColor: "#f3f4f6", 
      paddingVertical: 8,
      alignItems: "center" 
    },
    col1: { width: '50%', paddingRight: 10 },
    col2: { width: '25%', textAlign: 'center' },
    col3: { width: '25%', textAlign: 'center' },
    
    headerText: {
      fontSize: 11,
      fontWeight: 'bold',
      color: '#374151',
      textTransform: 'uppercase',
    },
    cellText: {
      fontSize: 10,
      color: '#4b5563',
    },
    cellBoldText: {
      fontSize: 10,
      fontWeight: 'bold',
      color: '#dc2626', // Red text for critical stock
    },
    cellNormalBoldText: {
      fontSize: 10,
      fontWeight: 'bold',
      color: '#111827',
    }
  });

  const currentDate = new Date();
  const formattedDate = currentDate.toLocaleDateString();
  const formattedTime = currentDate.toLocaleTimeString();

  return (
    <Container>
      <PDFViewer className="pdfviewer">
        <Document title="Reporte Stock Bajo Mínimo">
          <Page size="A4" style={styles.page}>
            {/* Header */}
            <View style={styles.header}>
              <View>
                <Text style={styles.title}>Alerta de Stock</Text>
                <Text style={styles.subtitle}>Productos por debajo del nivel mínimo establecido</Text>
              </View>
              <View>
                <Text style={styles.companyText}>{dataempresa?.nombre ?? "Tu Empresa"}</Text>
                <Text style={styles.dateText}>Generado el {formattedDate} a las {formattedTime}</Text>
              </View>
            </View>

            {/* Table */}
            <View style={styles.table}>
              {/* Table Header */}
              <View style={styles.tableHeaderRow}>
                <View style={styles.col1}><Text style={styles.headerText}>Producto / Descripción</Text></View>
                <View style={styles.col2}><Text style={styles.headerText}>Stock Actual</Text></View>
                <View style={styles.col3}><Text style={styles.headerText}>Mínimo Requerido</Text></View>
              </View>

              {/* Table Body */}
              {data?.map((item, index) => (
                <View style={styles.tableRow} key={item.id ?? index}>
                  <View style={styles.col1}>
                    <Text style={styles.cellText}>{item.descripcion}</Text>
                  </View>
                  <View style={styles.col2}>
                    <Text style={styles.cellBoldText}>{item.stock}</Text>
                  </View>
                  <View style={styles.col3}>
                    <Text style={styles.cellNormalBoldText}>{item.stock_minimo}</Text>
                  </View>
                </View>
              ))}
              
              {(!data || data.length === 0) && (
                <View style={[styles.tableRow, { justifyContent: 'center', paddingVertical: 20 }]}>
                  <Text style={[styles.cellText, { color: '#9ca3af', width: '100%', textAlign: 'center' }]}>
                    ¡Todo bien! No hay productos por debajo del stock mínimo.
                  </Text>
                </View>
              )}
            </View>
          </Page>
        </Document>
      </PDFViewer>
    </Container>
  );
}

const Container = styled.div`
  width: 100%;
  height: calc(100vh - 120px);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
  border: 1px solid ${({theme})=>theme.bg3};
  
  .pdfviewer {
    width: 100%;
    height: 100%;
    border: none;
    background: #f1f5f9;
  }
`;

export default StockBajoMinimo;