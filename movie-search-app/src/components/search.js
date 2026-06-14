import React from "react";

function Search({ searchInput, search }) {
    return (
        <div className="search-bar">
            <input
                type="text"
                className="search"
                placeholder="Search for a movie"
                onChange={searchInput}
                onKeyPress={search}
            />
        </div>
    );
}

export default Search;
