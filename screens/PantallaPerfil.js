import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Alert,
  ActivityIndicator,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';


export default function PantallaPerfil() {
  // Referencia de la imagen definitiva que se muestra en el perfil (URI o null)
  const [fotoPerfil, setFotoPerfil] = useState(null);

  // Referencia temporal de la imagen recién capturada/seleccionada,
  // pendiente de confirmación antes de reemplazar la foto de perfil.
  const [fotoTemporal, setFotoTemporal] = useState(null);

  // Controla la visibilidad del modal de opciones (Cámara / Galería)
  const [modalOpcionesVisible, setModalOpcionesVisible] = useState(false);

  // Controla la visibilidad del modal de confirmación (reto de profundización)
  const [modalConfirmarVisible, setModalConfirmarVisible] = useState(false);

  // Indicador de procesamiento mientras se abre la cámara/galería
  const [procesando, setProcesando] = useState(false);

  // ------------------------------------------------------------------
  // Solicitar permiso y abrir la galería
  // ------------------------------------------------------------------
  const seleccionarDeGaleria = async () => {
    setModalOpcionesVisible(false);
    try {
      const permiso = await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permiso.granted) {
        Alert.alert(
          'Permiso requerido',
          'Debes permitir el acceso a la galería para seleccionar una fotografía.'
        );
        return;
      }

      setProcesando(true);
      const resultado = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!resultado.canceled) {
        // No se guarda directamente: se pide confirmación primero
        setFotoTemporal(resultado.assets[0].uri);
        setModalConfirmarVisible(true);
      }
      // Si el usuario cancela, la foto de perfil actual no se modifica
    } catch (error) {
      Alert.alert('Error', 'Ocurrió un problema al acceder a la galería.');
    } finally {
      setProcesando(false);
    }
  };

  // ------------------------------------------------------------------
  // Solicitar permiso y abrir la cámara
  // ------------------------------------------------------------------
  const tomarFotografia = async () => {
    setModalOpcionesVisible(false);
    try {
      const permiso = await ImagePicker.requestCameraPermissionsAsync();

      if (!permiso.granted) {
        Alert.alert(
          'Permiso requerido',
          'Debes permitir el acceso a la cámara para tomar una fotografía.'
        );
        return;
      }

      setProcesando(true);
      const resultado = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!resultado.canceled) {
        setFotoTemporal(resultado.assets[0].uri);
        setModalConfirmarVisible(true);
      }
    } catch (error) {
      Alert.alert('Error', 'Ocurrió un problema al acceder a la cámara.');
    } finally {
      setProcesando(false);
    }
  };

  // ------------------------------------------------------------------
  // Confirmar el guardado de la nueva foto (reemplaza el estado definitivo)
  // ------------------------------------------------------------------
  const confirmarNuevaFoto = () => {
    setFotoPerfil(fotoTemporal);
    setFotoTemporal(null);
    setModalConfirmarVisible(false);

    // Punto de extensión para el reto de profundización:
    // aquí se podría llamar a subirFotoAlServidor(fotoPerfil)
    // para enviar el archivo mediante multipart/form-data.
  };

  // Cancela la confirmación sin modificar la fotografía actual
  const cancelarNuevaFoto = () => {
    setFotoTemporal(null);
    setModalConfirmarVisible(false);
  };

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>Mi Perfil</Text>

      {/* Espacio para la fotografía de perfil */}
      <View style={estilos.circuloFoto}>
        {procesando ? (
          <ActivityIndicator size="large" color="#5700a9" />
        ) : fotoPerfil ? (
          <Image source={{ uri: fotoPerfil }} style={estilos.imagen} />
        ) : (
          <Text style={estilos.textoPlaceholder}>Sin fotografía</Text>
        )}
      </View>

      <Text style={estilos.estado}>
        {fotoPerfil ? 'Fotografía de perfil actualizada' : 'No hay fotografía seleccionada'}
      </Text>

      {/* Acción: Actualizar foto */}
      <TouchableOpacity
        style={estilos.botonPrincipal}
        onPress={() => setModalOpcionesVisible(true)}
      >
        <Text style={estilos.textoBoton}>Actualizar foto</Text>
      </TouchableOpacity>

      {/* Modal de opciones: Cámara / Galería / Cancelar */}
      <Modal visible={modalOpcionesVisible} transparent animationType="fade">
        <View style={estilos.fondoModal}>
          <View style={estilos.cajaModal}>
            <Text style={estilos.tituloModal}>Actualizar fotografía</Text>

            <TouchableOpacity style={estilos.opcionModal} onPress={tomarFotografia}>
              <Text style={estilos.textoOpcion}>📷 Tomar fotografía</Text>
            </TouchableOpacity>

            <TouchableOpacity style={estilos.opcionModal} onPress={seleccionarDeGaleria}>
              <Text style={estilos.textoOpcion}>🖼️ Elegir de galería</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[estilos.opcionModal, estilos.opcionCancelar]}
              onPress={() => setModalOpcionesVisible(false)}
            >
              <Text style={[estilos.textoOpcion, estilos.textoCancelar]}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Modal de confirmación antes de guardar (reto de profundización) */}
      <Modal visible={modalConfirmarVisible} transparent animationType="fade">
        <View style={estilos.fondoModal}>
          <View style={estilos.cajaModal}>
            <Text style={estilos.tituloModal}>¿Guardar esta fotografía?</Text>

            {fotoTemporal && (
              <Image source={{ uri: fotoTemporal }} style={estilos.previewConfirmacion} />
            )}

            <View style={estilos.filaBotones}>
              <TouchableOpacity
                style={[estilos.botonConfirmacion, estilos.botonCancelarConf]}
                onPress={cancelarNuevaFoto}
              >
                <Text style={estilos.textoBoton}>Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[estilos.botonConfirmacion, estilos.botonGuardarConf]}
                onPress={confirmarNuevaFoto}
              >
                <Text style={estilos.textoBoton}>Guardar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 24,
  },
  titulo: {
    fontSize: 24,
    fontWeight: '800',
    color: '#00324D',
    marginBottom: 24,
  },
  circuloFoto: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: '#5700a9',
  },
  imagen: {
    width: '100%',
    height: '100%',
  },
  textoPlaceholder: {
    color: '#64748B',
    fontSize: 13,
    textAlign: 'center',
    paddingHorizontal: 12,
  },
  estado: {
    marginTop: 14,
    fontSize: 14,
    color: '#334155',
  },
  botonPrincipal: {
    marginTop: 28,
    backgroundColor: '#5700a9',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
  },
  textoBoton: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },
  fondoModal: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  cajaModal: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    alignItems: 'center',
  },
  tituloModal: {
    fontSize: 17,
    fontWeight: '700',
    color: '#00324D',
    marginBottom: 16,
  },
  opcionModal: {
    width: '100%',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    alignItems: 'center',
  },
  textoOpcion: {
    fontSize: 15,
    color: '#1E293B',
  },
  opcionCancelar: {
    borderBottomWidth: 0,
  },
  textoCancelar: {
    color: '#DC2626',
    fontWeight: '600',
  },
  previewConfirmacion: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: 20,
  },
  filaBotones: {
    flexDirection: 'row',
    gap: 12,
  },
  botonConfirmacion: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
  },
  botonCancelarConf: {
    backgroundColor: '#94A3B8',
  },
  botonGuardarConf: {
    backgroundColor: '#39A900',
  },
});
