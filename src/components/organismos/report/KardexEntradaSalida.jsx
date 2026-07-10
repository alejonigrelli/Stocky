import styled from "styled-components";
import { Document, Page, Text, View, StyleSheet, PDFViewer } from "@react-pdf/renderer";
import { Buscador, ListaGenerica, useEmpresaStore, useProductosStore } from "../../../index";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

function KardexEntradaSalida() {
  const [stateListaProductos, setStateListaProductos] = useState(false);
  const { buscarproductos, buscador, setBuscador, selectproductos, reportKardexEntradaSalida, productosItemSelect } = useProductosStore();
  const { dataempresa } = useEmpresaStore();
  
  const { data, isLoading, error } = useQuery({
    queryKey: ["Reporte kardex entrada salida", { _id_empresa: dataempresa?.id, _id_producto: productosItemSelect?.id }],
    queryFn: () => reportKardexEntradaSalida({ _id_empresa: dataempresa?.id, _id_producto: productosItemSelect?.id }),
    enabled: !!dataempresa
  });

  const { data: dataproductosbuscador, isLoading: productosBuscador, error: errorBuscador } = useQuery({
    queryKey: ["Reporte Buscar Productos", { id_empresa: dataempresa?.id, descripcion: buscador }],
    queryFn: () => buscarproductos({ _id_empresa: dataempresa?.id, buscador: buscador }),
    enabled: !!dataempresa
  });

  const styles = StyleSheet.create({
    page: { 
      padding: 30,
      backgroundColor: '#ffffff',
      fontFamily: 'Helvetica',
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      marginBottom: 25,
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
    // Columns for Landscape A4 (6 cols)
    colUser: { width: '18%', paddingRight: 5 },
    colProd: { width: '30%', paddingRight: 5 },
    colType: { width: '15%', paddingRight: 5 },
    colQty: { width: '12%', textAlign: 'center' },
    colStock: { width: '12%', textAlign: 'center' },
    colDate: { width: '13%', textAlign: 'right' },
    
    headerText: {
      fontSize: 10,
      fontWeight: 'bold',
      color: '#374151',
      textTransform: 'uppercase',
    },
    cellText: {
      fontSize: 9,
      color: '#4b5563',
    },
    cellBoldText: {
      fontSize: 9,
      fontWeight: 'bold',
      color: '#111827',
    },
    badgeEntrada: {
      fontSize: 9,
      color: '#16a34a',
      fontWeight: 'bold',
    },
    badgeSalida: {
      fontSize: 9,
      color: '#dc2626',
      fontWeight: 'bold',
    }
  });

  const currentDate = new Date();
  const formattedDate = currentDate.toLocaleDateString();
  const formattedTime = currentDate.toLocaleTimeString();

  return (
    <Container>
      <PDFViewer className="pdfviewer">
        <Document title="Reporte Entradas y Salidas">
          <Page size="A4" orientation="landscape" style={styles.page}>
            {/* Header */}
            <View style={styles.header}>
              <View>
                <Text style={styles.title}>Movimientos Kardex</Text>
                <Text style={styles.subtitle}>Reporte detallado de entradas y salidas por producto</Text>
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
                <View style={styles.colUser}><Text style={styles.headerText}>Usuario</Text></View>
                <View style={styles.colProd}><Text style={styles.headerText}>Producto</Text></View>
                <View style={styles.colType}><Text style={styles.headerText}>Tipo Mov.</Text></View>
                <View style={styles.colQty}><Text style={styles.headerText}>Cantidad</Text></View>
                <View style={styles.colStock}><Text style={styles.headerText}>Saldo Stock</Text></View>
                <View style={styles.colDate}><Text style={styles.headerText}>Fecha</Text></View>
              </View>

              {/* Table Body */}
              {data?.map((item, index) => (
                <View style={styles.tableRow} key={item.id ?? index}>
                  <View style={styles.colUser}>
                    <Text style={styles.cellText}>{item.nombre}</Text>
                  </View>
                  <View style={styles.colProd}>
                    <Text style={styles.cellText}>{item.descripcion}</Text>
                  </View>
                  <View style={styles.colType}>
                    <Text style={item.tipo === "entrada" ? styles.badgeEntrada : styles.badgeSalida}>
                      {item.tipo.toUpperCase()}
                    </Text>
                  </View>
                  <View style={styles.colQty}>
                    <Text style={styles.cellBoldText}>{item.cantidad}</Text>
                  </View>
                  <View style={styles.colStock}>
                    <Text style={styles.cellBoldText}>{item.stock}</Text>
                  </View>
                  <View style={styles.colDate}>
                    <Text style={styles.cellText}>{item.fecha}</Text>
                  </View>
                </View>
              ))}
              
              {(!data || data.length === 0) && (
                <View style={[styles.tableRow, { justifyContent: 'center', paddingVertical: 20 }]}>
                  <Text style={[styles.cellText, { color: '#9ca3af' }]}>
                    {!productosItemSelect?.id ? "Buscá y seleccioná un producto arriba para ver sus movimientos." : "No hay movimientos registrados para este producto."}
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

export default KardexEntradaSalida;