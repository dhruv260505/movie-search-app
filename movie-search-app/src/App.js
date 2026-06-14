import React, { useState } from "react";
import axios from "axios";
import Search from "./components/search";
import Detail from "./components/detail";
import "./App.css";

function App() {
  const [state, setState] = useState({
    s: "sherlock",
    year: "",
    type: "",
    results: [],
    selected: {},
});


    const apiurl = "https://www.omdbapi.com/?apikey=a2526df0";

    const searchInput = (e) => {
        let s = e.target.value;

        setState((prevState) => {
            return { ...prevState, s: s };
        });
    };

    const search = (e) => {
        if (e.key === "Enter") {
            setState((prevState) => ({ ...prevState, loading: true })); // Set loading to true
            axios(apiurl + "&s=" + state.s + "&page=" + state.page).then(({ data }) => {
                let results = data.Search;
                setState((prevState) => ({
                    ...prevState,
                    results: results,
                    loading: false, // Set loading to false
                }));
            });
        }
    };

    const openDetail = (id) => {
        axios(apiurl + "&i=" + id).then(({ data }) => {
            let result = data;
            setState((prevState) => {
                return { ...prevState, selected: result };
            });
        });
    };

    const closeDetail = () => {
        setState((prevState) => {
            return { ...prevState, selected: {} };
        });
    };

    return (
        <div className="App">
            <header className="App-header">
                <h1>Movie Mania</h1>
            </header>
            <main>
                <Search searchInput={searchInput} search={search} />

                {state.loading ? (
                    <div className="loading">Loading...</div>
                ) : state.results.length === 0 ? (
                    <div className="not-found">
                        <h2>No Results Found</h2>
                    </div>
                ) : (
                    <div className="container">
                        {state.results.map((e) => (
                            <div
                                key={e.imdbID} // Add key for React
                                className="item"
                                onClick={() => openDetail(e.imdbID)}
                            >
                                <img style={{ width: "200px" }} src={e.Poster} />
                                <h3 style={{ color: "white" }}>{e.Title}</h3>
                            </div>
                        ))}
                    </div>
                )}

                {typeof state.selected.Title != "undefined" ? (
                    <Detail selected={state.selected} closeDetail={closeDetail} />
                ) : (
                    false
                )}

                <div className="pagination">
                    <button
                        onClick={() => setState((prevState) => ({ ...prevState, page: prevState.page - 1 }))}
                        disabled={state.page === 1}
                    >
                        Prev
                    </button>
                    <button
                        onClick={() => setState((prevState) => ({ ...prevState, page: prevState.page + 1 }))}
                    >
                        Next
                    </button>
                </div>
            </main>
        </div>
    );
}

export default App;
