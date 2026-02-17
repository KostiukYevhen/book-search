import { ThemeProvider } from "styled-components"
import { theme } from "./styles/theme"
import { GlobalStyles } from "./styles/GlobalStyles";
import { Header } from "../widgets/header";
import { QuickSearch } from "../features/quick-search";

const App = () => {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <Header>
        <QuickSearch />
      </Header>
      <main></main>
    </ThemeProvider>
  );
};

export default App;