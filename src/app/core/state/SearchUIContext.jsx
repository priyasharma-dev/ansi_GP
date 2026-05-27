"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

const SearchUIContext = createContext(null);

export function SearchUIProvider({ children }) {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isRightPanelOpen, setIsRightPanelOpen] = useState(false);
  const [isRightPanelExpanded, setIsRightPanelExpanded] = useState(false);
  const [isRightPanelLoading, setIsRightPanelLoading] = useState(false);
  const [isDefaultRightPanelVisible, setDefaultRightPanelVisible] = useState(false);
  const [activeExplorer, setActiveExplorer] = useState(null);
  const [activeCategory, setActiveCategory] = useState("generic");
  const rightPanelLoadingTimeoutRef = useRef(null);

  useEffect(() => () => {
    if (rightPanelLoadingTimeoutRef.current) {
      window.clearTimeout(rightPanelLoadingTimeoutRef.current);
    }
  }, []);

  const openRightPanel = useCallback((product, options = {}) => {
    if (rightPanelLoadingTimeoutRef.current) {
      window.clearTimeout(rightPanelLoadingTimeoutRef.current);
      rightPanelLoadingTimeoutRef.current = null;
    }

    setSelectedProduct(product || null);
    setIsRightPanelOpen(true);
    setIsRightPanelExpanded(Boolean(options.expanded));

    if (product) {
      setIsRightPanelLoading(true);
      rightPanelLoadingTimeoutRef.current = window.setTimeout(() => {
        setIsRightPanelLoading(false);
        rightPanelLoadingTimeoutRef.current = null;
      }, 280);
      return;
    }

    setIsRightPanelLoading(false);
  }, []);

  const closeRightPanel = useCallback(() => {
    if (rightPanelLoadingTimeoutRef.current) {
      window.clearTimeout(rightPanelLoadingTimeoutRef.current);
      rightPanelLoadingTimeoutRef.current = null;
    }

    setSelectedProduct(null);
    setIsRightPanelOpen(false);
    setIsRightPanelExpanded(false);
    setIsRightPanelLoading(false);
  }, []);

  const resetRightPanel = useCallback(() => {
    if (rightPanelLoadingTimeoutRef.current) {
      window.clearTimeout(rightPanelLoadingTimeoutRef.current);
      rightPanelLoadingTimeoutRef.current = null;
    }

    setSelectedProduct(null);
    setIsRightPanelOpen(false);
    setIsRightPanelExpanded(false);
    setIsRightPanelLoading(false);
    setDefaultRightPanelVisible(false);
    setActiveExplorer(null);
  }, []);

  const openExplorer = useCallback((type, payload) => {
    if (rightPanelLoadingTimeoutRef.current) {
      window.clearTimeout(rightPanelLoadingTimeoutRef.current);
      rightPanelLoadingTimeoutRef.current = null;
    }

    setActiveExplorer({ type, payload });
    setSelectedProduct(null);
    setIsRightPanelOpen(false);
    setIsRightPanelExpanded(false);
    setIsRightPanelLoading(false);
  }, []);

  const closeExplorer = useCallback(() => {
    setActiveExplorer(null);
  }, []);

  const toggleRightPanelExpanded = useCallback(() => {
    setIsRightPanelExpanded((value) => !value);
  }, []);

  const value = useMemo(
    () => ({
      selectedProduct,
      isRightPanelOpen,
      isRightPanelExpanded,
      isRightPanelLoading,
      isDefaultRightPanelVisible,
      activeExplorer,
      activeCategory,
      openRightPanel,
      closeRightPanel,
      openExplorer,
      closeExplorer,
      toggleRightPanelExpanded,
      setActiveCategory,
      setDefaultRightPanelVisible,
      resetRightPanel,
    }),
    [
      selectedProduct,
      isRightPanelOpen,
      isRightPanelExpanded,
      isRightPanelLoading,
      isDefaultRightPanelVisible,
      activeExplorer,
      activeCategory,
      openRightPanel,
      closeRightPanel,
      openExplorer,
      closeExplorer,
      toggleRightPanelExpanded,
      setActiveCategory,
      setDefaultRightPanelVisible,
      resetRightPanel,
    ]
  );

  return (
    <SearchUIContext.Provider value={value}>
      {children}
    </SearchUIContext.Provider>
  );
}

export function useSearchUI() {
  const context = useContext(SearchUIContext);

  if (!context) {
    throw new Error("useSearchUI must be used within SearchUIProvider");
  }

  return context;
}
