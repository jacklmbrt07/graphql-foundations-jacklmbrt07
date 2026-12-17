import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import loadable from "@loadable/component";
import { Provider } from "react-redux";
import { QueryClient, QueryClientProvider } from "react-query";

import MainPage from "./views/MainPage";
import MoviePage from "./views/MoviePage";
import Footer from "./components/Footer";
import Header from "./components/Header";
import AppContainer from "./components/styled/AppContainer";
import ScrollToTop from "./components/ScrollToTop";

// redux
import { store } from "./store/redux/store";
import TestPage from "./views/TestPage";


const queryClient = new QueryClient();

// Lazy loading
const Loading = () => (<h1>Loading</h1>)

const LoadableMoviePage = loadable(() => import("./views/MoviePage"), {
    fallback: <Loading />
});

const LoadableMainPage = loadable(() => import("./views/MainPage"), {
  fallback: <Loading />
});

export default function App() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <AppContainer>
          <Router>
            <Header></Header>
            <Routes>
              <Route path="/" element={<MainPage />} />
              <Route path="/movie/:id" element={<LoadableMoviePage />}></Route>
              <Route path="/test" element={<TestPage />}></Route>
            </Routes>
            <ScrollToTop />
          </Router>
          <Footer></Footer>
        </AppContainer>
      </QueryClientProvider>
    </Provider>
  );
}
