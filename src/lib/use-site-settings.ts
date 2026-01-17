"use client";
import { useState, useEffect } from "react";
import { getSiteSettings, SiteSettings } from "./site-settings";

export function useSiteSettings() {
    const [settings, setSettings] = useState<SiteSettings | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getSiteSettings().then((data) => {
            setSettings(data);
            setLoading(false);
        });
    }, []);

    // Return a helper to fetch fresh data if needed
    const refresh = () => {
        setLoading(true);
        getSiteSettings().then((data) => {
            setSettings(data);
            setLoading(false);
        });
    };

    return { settings, loading, refresh };
}
