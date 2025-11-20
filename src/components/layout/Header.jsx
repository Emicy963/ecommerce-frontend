import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    FiShoppingCart, FiHeart, FiUser, FiMenu, FiX, 
  FiSearch, FiLogOut, FiPackage, FiSettings
} from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";

export default function Header() {
    const navigate = useNavigate();
    const { isAuthenticated, user, logout, isSeller, isAdmin } = useAuth();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    // Handler de busca
    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/products?search=${searchQuery}`);
            setSearchQuery("");
        }
    };

    // Handler de logout
    const handleLogout = () => {
        logout();
        setUserMenuOpen(false);
        navigate("/");
    };
}
