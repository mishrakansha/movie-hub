import { useState, useEffect, useRef } from "react";
import "./Header.css";

const Header = ({ onSearch }) => {
    const [searchTerm, setSearchTerm] = useState("");
    const debounceRef = useRef();

    // Debounce function created once
    useEffect(() => {
        debounceRef.current = (func, delay) => {
            let timeoutId;
            return (...args) => {
                if (timeoutId) clearTimeout(timeoutId);
                timeoutId = setTimeout(() => func(...args), delay);
            };
        };
    }, []);

    const debouncedSearch = useRef();

    useEffect(() => {
        if (!debouncedSearch.current && debounceRef.current) {
            debouncedSearch.current = debounceRef.current((term) => {
                onSearch(term);
            }, 500);
        }

        debouncedSearch.current(searchTerm);
    }, [searchTerm, onSearch]);

    return (
        <header className="app-header">
            <div className="logo-section">
                <div className="logo-icon">ð¬</div>
                <h1 className="title">MovieHub</h1>
            </div>
            <div className="search-section">
                <input
                    type="text"
                    className="search-input"
                    placeholder="Search movies..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
        </header>
    );
};

export default Header;