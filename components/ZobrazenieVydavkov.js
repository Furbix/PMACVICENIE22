import { useState } from "react";
import { StyleSheet, View } from "react-native";

import SumaVydavkov from "./SumaVydavkov";
import ZoznamVydavkov from "./ZoznamVydavkov";
import FiltrovanieVydavkov from "./FiltrovanieVydavkov";

import { GlobalStyles } from "../constant/styles";

export default function ZobrazenieVydavkov({ vydavky, pocetDniVydavkov }) {
  const [search, setSearch] = useState("");

  function filtrovanieTextInput(inputText) {
    setSearch(inputText);
  }

  const filtrovaneVydavky = vydavky.filter((vyd) =>
    (vyd.popis ?? "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <SumaVydavkov vydavky={filtrovaneVydavky} pocetDni={pocetDniVydavkov} />
      <FiltrovanieVydavkov
        value={search}
        filtrovanieTextInput={filtrovanieTextInput}
      />
      <ZoznamVydavkov vydavky={filtrovaneVydavky} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: GlobalStyles.colors.primary700,
  },
});