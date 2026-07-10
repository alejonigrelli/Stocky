import styled from "styled-components";
import { Document, Page, Text, View, StyleSheet, PDFViewer } from "@react-pdf/renderer";
import { Buscador, ListaGenerica, useEmpresaStore, useProductosStore } from "../../../index";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

function StockActualxProducto() {
  const [stateListaProductos, setStateListaProductos] = useState(false);
  const { buscarproductos, buscador, setBuscador, selectproductos, reportStockXProducto, productosItemSelect } = useProductosStore();
  const { dataempresa } = useEmpresaStore();
  
  const { data, isLoading, error } = useQuery({
    queryKey: ["Reporte Stock por Producto", { id_empresa: dataempresa?.id, id: productosItemSelect?.id }],
    queryFn: () => reportStockXProducto({ id_empresa: dataempresa?.id, id: productosItemSelect?.id }),
    enabled: !!dataempresa
  });

  const { data: dataproductosbuscador, isLoading: productosBuscador, error: errorBuscador } = useQuery({
    queryKey: ["Reporte Buscar Productos", { id_empresa: dataempresa?.id, descripcion: buscador }],
    queryFn: () => buscarproductos({ _id_empresa: dataempresa?.id, buscador: buscador }),
    enabled: !!dataempresa
  });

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
      color: '#111827',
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
    col1: { width: '70%', paddingRight: 10 },
    col2: { width: '30%', textAlign: 'right' },
    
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
      color: '#111827',
    }
  });

  const currentDate = new Date();
  const formattedDate = currentDate.toLocaleDateString();
  const formattedTime = currentDate.toLocaleTimeString();

  return (
    <Container>
      <Buscador funcion={() => setStateListaProductos(!stateListaProductos)} setBuscador={setBuscador} />
      {stateListaProductos && (
        <ListaGenerica
          funcion={(p) => {
            selectproductos(p);
            setBuscador("");
            setStateListaProductos(false);
          }}
          setState={() => setStateListaProductos(!stateListaProductos)}
          data={dataproductosbuscador}
          isLoading={productosBuscador}
          error={errorBuscador}
        />
      )}

      <PDFViewer className="pdfviewer">
        <Document title="Reporte Stock Individual">
          <Page size="A4" style={styles.page}>
            {/* Header */}
            <View style={styles.header}>
              <View>
                <Text style={styles.title}>Stock Individual</Text>
                <Text style={styles.subtitle}>Reporte de inventario por producto seleccionado</Text>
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
                </View>
              ))}
              
              {(!data || data.length === 0) && (
                <View style={[styles.tableRow, { justifyContent: 'center', paddingVertical: 20 }]}>
                  <Text style={[styles.cellText, { color: '#9ca3af' }]}>
                    {!productosItemSelect?.id ? "Buscá y seleccioná un producto arriba para ver su stock." : "No hay datos para el producto seleccionado."}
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
  display: flex;
  flex-direction: column;
  gap: 15px;

  .search-container {
    position: relative;
    width: 100%;
    max-width: 500px;
    z-index: 10;
  }

  .dropdown-wrapper {
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    margin-top: 8px;
    z-index: 20;
    background: ${({theme})=>theme.bg};
    border-radius: 12px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.15);
    border: 1px solid ${({theme})=>theme.bg3};
    overflow: hidden;
  }

  .pdfviewer {
    width: 100%;
    flex: 1;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 4px 12px rgba(0,0,0,0.05);
    border: 1px solid ${({theme})=>theme.bg3};
    background: #f1f5f9;
  }
`;

export default StockActualxProducto;