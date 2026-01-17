import { db } from "./firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

export interface SiteSettings {
    hero: {
        title: string;
        subtitle: string;
        tagline: string;
    };
    about: {
        title: string;
        description: string;
        story_p1: string;
        story_p2: string;
    };
    stats: {
        value: string;
        label: string;
    }[];
}

const DEFAULT_SETTINGS: SiteSettings = {
    hero: {
        title: "Tasin Ahmed",
        subtitle: "Python Developer | C Programmer",
        tagline: "ML Enthusiast | Data Scientist",
    },
    about: {
        title: "Building the Future with AI",
        description: "I am a Machine Learning enthusiast and developer with a strong foundation in Python and C. Currently diving deep into Deep Learning and Neural Networks.",
        story_p1: "I am passionate about understanding the math behind the models and building AI solutions that solve real-world problems. My goal is to bridge the gap between complex algorithms and practical applications.",
        story_p2: "Currently focused on Deep Learning architectures, I spend my time implementing foundational ML algorithms from scratch.",
    },
    stats: [
        { value: "2+", label: "Years Learning" },
        { value: "10+", label: "Projects" },
        { value: "5+", label: "Technologies" },
        { value: "100%", label: "Passion" },
    ]
};

export const getSiteSettings = async (): Promise<SiteSettings> => {
    try {
        const docRef = doc(db, "settings", "general");
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return { ...DEFAULT_SETTINGS, ...docSnap.data() } as SiteSettings;
        }
        return DEFAULT_SETTINGS;
    } catch (error) {
        console.error("Error fetching site settings:", error);
        return DEFAULT_SETTINGS;
    }
};

export const updateSiteSettings = async (settings: SiteSettings) => {
    const docRef = doc(db, "settings", "general");
    await setDoc(docRef, settings);
};
