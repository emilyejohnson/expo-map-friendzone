    import React, { useEffect, useState } from 'react';
    import { View, StyleSheet } from 'react-native';
    import MapView, { Marker } from 'react-native-maps';
    import * as Location from 'expo-location';


    const MapScreen = () => {
      const [currentLocation, setCurrentLocation] = useState(null);
      
      async function requestLocationPermissions() {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          console.log('Permission to access location was denied');
          return false;
        }
        return true;
      }
  
      async function getCurrentLocation() {
        let location = await Location.getCurrentPositionAsync({});
        return location.coords;
      }
      
      useEffect(() => {
        (async () => {
          let hasPermission = await requestLocationPermissions();
          if (hasPermission) {
            let coords = await getCurrentLocation();
            setCurrentLocation(coords);
          }
        })();
      }, []);

      return (
        <View style={styles.container}>
          {currentLocation && (
            <MapView
              style={styles.map}
              mapType="satellite" // Set mapType to 'satellite' for satellite view
              initialRegion={{
                latitude: currentLocation.latitude,
                longitude: currentLocation.longitude,
                latitudeDelta: 0.0922,
                longitudeDelta: 0.0421,
              }}
            >
              <Marker
                coordinate={{
                  latitude: currentLocation.latitude,
                  longitude: currentLocation.longitude,
                }}
                title="Your Location"
              />
            </MapView>
          )}
        </View>
      );
    };

    const styles = StyleSheet.create({
      container: {
        flex: 1,
      },
      map: {
        width: '100%',
        height: '100%',
      },
    });

    export default MapScreen;
