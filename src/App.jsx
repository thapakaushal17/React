import { DarkLight, ThemeProvider } from "./components/hooks/ContextAPI/DarkMode";

 export const App = () =>{
  return(
    <> 
      <ThemeProvider>
        <DarkLight />
      </ThemeProvider>
    </>
    );
};
export default App;