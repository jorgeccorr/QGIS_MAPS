var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Ud_admision_1 = new ol.format.GeoJSON();
var features_Ud_admision_1 = format_Ud_admision_1.readFeatures(json_Ud_admision_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Ud_admision_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Ud_admision_1.addFeatures(features_Ud_admision_1);
cluster_Ud_admision_1 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Ud_admision_1
});
var lyr_Ud_admision_1 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Ud_admision_1, 
                style: style_Ud_admision_1,
                popuplayertitle: 'Ud_admision',
                interactive: true,
    title: 'Ud_admision<br />\
    <img src="styles/legend/Ud_admision_1_0.png" /> ADMINISTRACION<br />\
    <img src="styles/legend/Ud_admision_1_1.png" /> ALMACEN<br />\
    <img src="styles/legend/Ud_admision_1_2.png" /> ANEXO<br />\
    <img src="styles/legend/Ud_admision_1_3.png" /> AREA CENTRO DIRECTIVO CENTRAL<br />\
    <img src="styles/legend/Ud_admision_1_4.png" /> AREA DE DIRECCION CENTRO DIRECTIVO CENTRAL<br />\
    <img src="styles/legend/Ud_admision_1_5.png" /> BUZON<br />\
    <img src="styles/legend/Ud_admision_1_6.png" /> CABECERA DE ZONA ADUANERA<br />\
    <img src="styles/legend/Ud_admision_1_7.png" /> CASETA RADIOENLACE<br />\
    <img src="styles/legend/Ud_admision_1_8.png" /> CENTRO COMERCIAL<br />\
    <img src="styles/legend/Ud_admision_1_9.png" /> CENTRO DE ADMISION MASIVA<br />\
    <img src="styles/legend/Ud_admision_1_10.png" /> CENTRO DE SERVICIOS RURALES<br />\
    <img src="styles/legend/Ud_admision_1_11.png" /> CENTRO DE TRANSPORTES<br />\
    <img src="styles/legend/Ud_admision_1_12.png" /> CENTRO DE TRATAMIENTO AUTOMATIZADO<br />\
    <img src="styles/legend/Ud_admision_1_13.png" /> CENTRO DE TRATAMIENTO LOCAL<br />\
    <img src="styles/legend/Ud_admision_1_14.png" /> CENTRO DE TRATAMIENTO PROVINCIAL<br />\
    <img src="styles/legend/Ud_admision_1_15.png" /> CENTRO LOGISTICO CORREOS FRIO<br />\
    <img src="styles/legend/Ud_admision_1_16.png" /> CENTRO LOGISTICO INTEGRADO<br />\
    <img src="styles/legend/Ud_admision_1_17.png" /> CORREOS EXPRESS<br />\
    <img src="styles/legend/Ud_admision_1_18.png" /> DIRECCION GENERAL<br />\
    <img src="styles/legend/Ud_admision_1_19.png" /> DISTRIBUCIÓN CORREOS FRÍO<br />\
    <img src="styles/legend/Ud_admision_1_20.png" /> DISTRITO DE REPARTO<br />\
    <img src="styles/legend/Ud_admision_1_21.png" /> ENLACE RURAL<br />\
    <img src="styles/legend/Ud_admision_1_22.png" /> ESTAFETA OFICIAL<br />\
    <img src="styles/legend/Ud_admision_1_23.png" /> FILATELIA<br />\
    <img src="styles/legend/Ud_admision_1_24.png" /> GABINETE TELEGRAFICO<br />\
    <img src="styles/legend/Ud_admision_1_25.png" /> GARAGE<br />\
    <img src="styles/legend/Ud_admision_1_26.png" /> GRUPO URBANO<br />\
    <img src="styles/legend/Ud_admision_1_27.png" /> GRUPO URGENTE<br />\
    <img src="styles/legend/Ud_admision_1_28.png" /> GUARDERIA<br />\
    <img src="styles/legend/Ud_admision_1_29.png" /> JEF. CORREOS Y TELEGRAFOS (CEUTA Y MELILLA)<br />\
    <img src="styles/legend/Ud_admision_1_30.png" /> JEFATURA DE REPARTO<br />\
    <img src="styles/legend/Ud_admision_1_31.png" /> JEFATURA EQUIPO CENTRO DIRECTIVO CENTRAL<br />\
    <img src="styles/legend/Ud_admision_1_32.png" /> JEFATURA ESTRUCTURA ZONA TERRITORIAL<br />\
    <img src="styles/legend/Ud_admision_1_33.png" /> JEFATURA PROVINCIAL<br />\
    <img src="styles/legend/Ud_admision_1_34.png" /> LABORATORIO INNOVACIÓN<br />\
    <img src="styles/legend/Ud_admision_1_35.png" /> NEGOCIADO CENTRO DIRECTIVO CENTRAL<br />\
    <img src="styles/legend/Ud_admision_1_36.png" /> NEXEA<br />\
    <img src="styles/legend/Ud_admision_1_37.png" /> OFICINA AUXILIAR<br />\
    <img src="styles/legend/Ud_admision_1_38.png" /> OFICINA CAMBIO AVION<br />\
    <img src="styles/legend/Ud_admision_1_39.png" /> OFICINA EN ENTORNO EMPRESARIAL<br />\
    <img src="styles/legend/Ud_admision_1_40.png" /> OFICINA PRINCIPAL<br />\
    <img src="styles/legend/Ud_admision_1_41.png" /> OFICINA SATELITE PERSONAL DIVISION CORREO<br />\
    <img src="styles/legend/Ud_admision_1_42.png" /> OFICINA SATELITE PERSONAL DIVISION OFICINAS<br />\
    <img src="styles/legend/Ud_admision_1_43.png" /> OFICINA TECNICA<br />\
    <img src="styles/legend/Ud_admision_1_44.png" /> OFICINA VIRTUAL DIRECCION RED OFICINAS<br />\
    <img src="styles/legend/Ud_admision_1_45.png" /> PABELLON POSTAL ESTACION AEROPUERTO<br />\
    <img src="styles/legend/Ud_admision_1_46.png" /> PUESTO BASE-N11-N12 CENTRO DIR CENTRAL<br />\
    <img src="styles/legend/Ud_admision_1_47.png" /> PUNTO CONVENIENCIA CORREOS<br />\
    <img src="styles/legend/Ud_admision_1_48.png" /> PUNTO CONVENIENCIA EXTERNO<br />\
    <img src="styles/legend/Ud_admision_1_49.png" /> REPETIDORES<br />\
    <img src="styles/legend/Ud_admision_1_50.png" /> RURALES X<br />\
    <img src="styles/legend/Ud_admision_1_51.png" /> RURALES Y<br />\
    <img src="styles/legend/Ud_admision_1_52.png" /> RURALES Z<br />\
    <img src="styles/legend/Ud_admision_1_53.png" /> SALA APARATOS<br />\
    <img src="styles/legend/Ud_admision_1_54.png" /> SALA CLASIFICACION CARTERIA<br />\
    <img src="styles/legend/Ud_admision_1_55.png" /> SALA CLASIFICACION URGENTE<br />\
    <img src="styles/legend/Ud_admision_1_56.png" /> SALA DE TRATAMIENTO AUTOMATIZADA<br />\
    <img src="styles/legend/Ud_admision_1_57.png" /> SALA DE TRATAMIENTO MANUAL<br />\
    <img src="styles/legend/Ud_admision_1_58.png" /> SECCION CENTRO DIRECTIVO CENTRAL<br />\
    <img src="styles/legend/Ud_admision_1_59.png" /> SERVICIO CENTRO DIRECTIVO CENTRAL<br />\
    <img src="styles/legend/Ud_admision_1_60.png" /> SUBDIRECCION CENTRO DIRECTIVO CENTRAL<br />\
    <img src="styles/legend/Ud_admision_1_61.png" /> SUCURSAL URBANA<br />\
    <img src="styles/legend/Ud_admision_1_62.png" /> TRANSPORTE Y DISTRIBUCION<br />\
    <img src="styles/legend/Ud_admision_1_63.png" /> TRATAMIENTO MANUAL Y ZONA LOGISTICA (CARGA/DESCARGA)<br />\
    <img src="styles/legend/Ud_admision_1_64.png" /> UNIDAD CUARTO NIVEL ESTRUCTURA PROVINCIAL<br />\
    <img src="styles/legend/Ud_admision_1_65.png" /> UNIDAD CUARTO NIVEL ZONA TERRITORIAL<br />\
    <img src="styles/legend/Ud_admision_1_66.png" /> UNIDAD DE ADMISION MASIVA<br />\
    <img src="styles/legend/Ud_admision_1_67.png" /> UNIDAD DE DISTRIBUCION<br />\
    <img src="styles/legend/Ud_admision_1_68.png" /> UNIDAD DE PRODUCTO REGISTRADO<br />\
    <img src="styles/legend/Ud_admision_1_69.png" /> UNIDAD DE RECOGIDA<br />\
    <img src="styles/legend/Ud_admision_1_70.png" /> UNIDAD DE REPARTO<br />\
    <img src="styles/legend/Ud_admision_1_71.png" /> UNIDAD QUINTO NIVEL ESTRUCTURA PROVINCIAL<br />\
    <img src="styles/legend/Ud_admision_1_72.png" /> UNIDAD SEGUNDO NIVEL ESTRUCTURA PROVINCIAL<br />\
    <img src="styles/legend/Ud_admision_1_73.png" /> UNIDAD SEGUNDO NIVEL ZONA TERRITORIAL<br />\
    <img src="styles/legend/Ud_admision_1_74.png" /> UNIDAD SEPTIMO NIVEL ESTRUCTURA PROVINCIAL<br />\
    <img src="styles/legend/Ud_admision_1_75.png" /> UNIDAD SEXTO NIVEL ESTRUCTURA PROVINCIAL<br />\
    <img src="styles/legend/Ud_admision_1_76.png" /> UNIDAD TERCER NIVEL ESTRUCTURA PROVINCIAL<br />\
    <img src="styles/legend/Ud_admision_1_77.png" /> UNIDAD TERCER NIVEL ZONA TERRITORIAL<br />\
    <img src="styles/legend/Ud_admision_1_78.png" /> UNIDADES EXTERNAS<br />\
    <img src="styles/legend/Ud_admision_1_79.png" /> USE<br />\
    <img src="styles/legend/Ud_admision_1_80.png" /> VARIOS<br />\
    <img src="styles/legend/Ud_admision_1_81.png" /> VARIOS OFICINAS<br />\
    <img src="styles/legend/Ud_admision_1_82.png" /> VIRTUALES DE FINANZAS<br />\
    <img src="styles/legend/Ud_admision_1_83.png" /> ZONA LOGISTICA<br />\
    <img src="styles/legend/Ud_admision_1_84.png" /> <br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_Ud_admision_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Ud_admision_1];
lyr_Ud_admision_1.set('fieldAliases', {'Cod Codired': 'Cod Codired', 'Nom Unidad': 'Nom Unidad', 'Nivel': 'Nivel', 'Cod Continente': 'Cod Continente', 'Cod Concentradora': 'Cod Concentradora', 'Cod Unidad Sector': 'Cod Unidad Sector', 'Cod Tipo': 'Cod Tipo', 'Des Tipo Unidad': 'Des Tipo Unidad', 'Des Tipo Ssrr': 'Des Tipo Ssrr', 'Num Latitud Etrs89': 'Num Latitud Etrs89', 'Num Longitud Etrs89': 'Num Longitud Etrs89', 'Des Email': 'Des Email', 'Des Telefono': 'Des Telefono', 'Nom Responsable': 'Nom Responsable', });
lyr_Ud_admision_1.set('fieldImages', {'Cod Codired': 'TextEdit', 'Nom Unidad': 'TextEdit', 'Nivel': 'Range', 'Cod Continente': 'TextEdit', 'Cod Concentradora': 'Range', 'Cod Unidad Sector': 'Range', 'Cod Tipo': 'TextEdit', 'Des Tipo Unidad': 'TextEdit', 'Des Tipo Ssrr': 'TextEdit', 'Num Latitud Etrs89': 'TextEdit', 'Num Longitud Etrs89': 'TextEdit', 'Des Email': 'TextEdit', 'Des Telefono': 'TextEdit', 'Nom Responsable': 'TextEdit', });
lyr_Ud_admision_1.set('fieldLabels', {'Cod Codired': 'no label', 'Nom Unidad': 'no label', 'Nivel': 'no label', 'Cod Continente': 'no label', 'Cod Concentradora': 'no label', 'Cod Unidad Sector': 'no label', 'Cod Tipo': 'no label', 'Des Tipo Unidad': 'no label', 'Des Tipo Ssrr': 'no label', 'Num Latitud Etrs89': 'no label', 'Num Longitud Etrs89': 'no label', 'Des Email': 'no label', 'Des Telefono': 'no label', 'Nom Responsable': 'no label', });
lyr_Ud_admision_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});