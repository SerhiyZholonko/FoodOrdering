import { StyleSheet, FlatList } from 'react-native';
import products from '@assets/data/products';
import ProductListItem from '@components/ProductListItem';
import { View } from '@components/Themed';

export default function MenuScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        renderItem={({ item }) => <ProductListItem product={item} />}
        numColumns={2}
        //contentContainerStyle={{gap:30}}
        //key={2}
       contentContainerStyle={styles.listContainer}
        columnWrapperStyle={styles.row}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContainer: { gap:10,
    padding: 10,
  },
  row: {
    gap: 10,
    justifyContent: 'space-between',
    paddingHorizontal: 5,
  },
});


