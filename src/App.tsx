import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useUserStore } from './stores/userStore';
import TitlePage from './pages/title/TitlePage';
import HomePage from './pages/lobby/HomePage';
import ScoutPage from './pages/scout/ScoutPage';
import LeaguePage from './pages/league/LeaguePage';
import MyPage from './pages/mypage/MyPage';
import MarketPage from './pages/market/MarketPage';
import DMPage from './pages/dm/DMPage';
import UserSearchPage from './pages/user-search/UserSearchPage';
import TestMatchPage from './pages/testmatch/TestMatchPage';
import ItemsPage from './pages/items/ItemsPage';

function AppRoutes() {
    const { user, loadFromStorage } = useUserStore();

    useEffect(() => {
        loadFromStorage();
    }, []);

    return (
        <Routes>
            <Route path="/" element={user ? <Navigate to="/home" replace /> : <TitlePage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/scout" element={<ScoutPage />} />
            <Route path="/league" element={<LeaguePage />} />
            <Route path="/mypage" element={<MyPage />} />
            <Route path="/market" element={<MarketPage />} />
            <Route path="/dm" element={<DMPage />} />
            <Route path="/user-search" element={<UserSearchPage />} />
            <Route path="/testmatch" element={<TestMatchPage />} />
            <Route path="/items" element={<ItemsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}

export default function App() {
    return (
        <BrowserRouter>
            <AppRoutes />
        </BrowserRouter>
    );
}
