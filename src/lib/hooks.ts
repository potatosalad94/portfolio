import { useCallback, useEffect, useState } from "react";

// Hook for smooth scrolling between sections
export const useSmoothScroll = () => {
    const scrollToSection = useCallback((elementId: string) => {
        const element = document.getElementById(elementId);
        if (element) {
            const offsetTop = element.offsetTop - 80; // Account for navigation height
            window.scrollTo({
                top: offsetTop,
                behavior: "smooth",
            });
        }
    }, []);

    return { scrollToSection };
};

// Hook to track scroll position and active section
export const useScrollSpy = (sectionIds: string[], offset = 100) => {
    const [activeSection, setActiveSection] = useState<string>("");

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + offset;

            for (let i = sectionIds.length - 1; i >= 0; i--) {
                const section = document.getElementById(sectionIds[i]);
                if (section && section.offsetTop <= scrollPosition) {
                    setActiveSection(sectionIds[i]);
                    break;
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll(); // Call once to set initial state

        return () => window.removeEventListener("scroll", handleScroll);
    }, [sectionIds, offset]);

    return activeSection;
};

// Hook for intersection observer animations
export const useInView = (threshold = 0.1) => {
    const [ref, setRef] = useState<HTMLElement | null>(null);
    const [isInView, setIsInView] = useState(false);

    useEffect(() => {
        if (!ref) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsInView(entry.isIntersecting);
            },
            { threshold }
        );

        observer.observe(ref);

        return () => {
            if (ref) observer.unobserve(ref);
        };
    }, [ref, threshold]);

    return [setRef, isInView] as const;
};

// Hook for managing form state with validation
export const useFormState = <T extends Record<string, any>>(
    initialState: T,
    validate?: (values: T) => Partial<Record<keyof T, string>>
) => {
    const [values, setValues] = useState<T>(initialState);
    const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
    const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>(
        {}
    );

    const setValue = useCallback(
        (field: keyof T, value: any) => {
            setValues((prev) => ({ ...prev, [field]: value }));

            // Clear error when user starts typing
            if (errors[field]) {
                setErrors((prev) => ({ ...prev, [field]: undefined }));
            }
        },
        [errors]
    );

    const setFieldTouched = useCallback((field: keyof T) => {
        setTouched((prev) => ({ ...prev, [field]: true }));
    }, []);

    const validateForm = useCallback(() => {
        if (!validate) return true;

        const newErrors = validate(values);
        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    }, [values, validate]);

    const resetForm = useCallback(() => {
        setValues(initialState);
        setErrors({});
        setTouched({});
    }, [initialState]);

    return {
        values,
        errors,
        touched,
        setValue,
        setFieldTouched,
        validateForm,
        resetForm,
    };
};

// Hook for managing loading states
export const useLoading = () => {
    const [isLoading, setIsLoading] = useState(false);

    const withLoading = useCallback(
        async (asyncFunction: () => Promise<any>) => {
            setIsLoading(true);
            try {
                const result = await asyncFunction();
                return result;
            } finally {
                setIsLoading(false);
            }
        },
        []
    );

    return { isLoading, setIsLoading, withLoading };
};
