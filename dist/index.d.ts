import React, { ButtonHTMLAttributes, ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';

declare const AnimatedButton: ({ text, bg, color, size, width, radius, border, weight, shadow, onClick }: {
    text?: string;
    bg?: string;
    color?: string;
    size?: string;
    width?: string;
    radius?: string;
    border?: string;
    weight?: string;
    shadow?: string;
    onClick: any;
}) => React.JSX.Element;

declare const AnimatedForm: ({ title, description, submitText, accent, bg, onSubmit }: {
    title?: string;
    description?: string;
    submitText?: string;
    accent?: string;
    bg?: string;
    onSubmit?: (data: any) => void;
}) => React.JSX.Element;

interface AvatarCardProps extends React.HTMLAttributes<HTMLDivElement> {
    name?: string;
    role?: string;
    followers?: number;
    following?: number;
    projects?: number;
    bio?: string;
    avatar?: string;
    accent?: string;
    bg?: string;
    radius?: string;
}

declare const AvatarCard: React.ForwardRefExoticComponent<AvatarCardProps & React.RefAttributes<HTMLDivElement>>;

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    /**
     * The content to be rendered inside the button
     */
    children?: ReactNode;
    /**
     * The visual style of the button
     * @default "primary"
     */
    variant?: ButtonVariant;
    /**
     * The size of the button
     * @default "md"
     */
    size?: ButtonSize;
    /**
     * If true, the button will show a loading spinner and become disabled
     * @default false
     */
    loading?: boolean;
    /**
     * If true, the button will be disabled
     * @default false
     */
    disabled?: boolean;
    /**
     * Icon to be placed on the left side of the button text
     */
    leftIcon?: LucideIcon;
    /**
     * Icon to be placed on the right side of the button text
     */
    rightIcon?: LucideIcon;
    /**
     * Additional custom CSS classes
     */
    className?: string;
}

declare const Button: React.ForwardRefExoticComponent<ButtonProps & React.RefAttributes<HTMLButtonElement>>;

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    title?: string;
    description?: string;
    icon?: React.ReactNode;
    tag?: string;
    variant?: "default" | "primary" | "outline" | "glass";
    onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
}

declare const Card: React.ForwardRefExoticComponent<CardProps & React.RefAttributes<HTMLDivElement>>;

declare const Charts: ({ type, data, title, accent, bg, radius, showGrid, showValues, }: {
    type?: string;
    data?: {
        label: string;
        value: number;
    }[];
    title?: string;
    accent?: string;
    bg?: string;
    radius?: string;
    showGrid?: boolean;
    showValues?: boolean;
}) => React.JSX.Element;

declare const ColorPicker: ({ defaultColor, showOpacity, showEyedropper, showInput, accent, bg, radius, onChange, swatches, }: {
    defaultColor?: string;
    showOpacity?: boolean;
    showEyedropper?: boolean;
    showInput?: boolean;
    accent?: string;
    bg?: string;
    radius?: string;
    onChange?: (color: any) => void;
    swatches?: string[];
}) => React.JSX.Element;

declare const EcommerceCard: ({ image, title, description, price, currency, accent, bg, onAddToCart, onViewDetails }: {
    image?: string;
    title?: string;
    description?: string;
    price?: number;
    currency?: string;
    accent?: string;
    bg?: string;
    onAddToCart?: () => void;
    onViewDetails?: () => void;
}) => React.JSX.Element;

declare const FileUpload: ({ accept, multiple, maxSizeMB, accent, bg, radius, label, subLabel, onUpload, }: {
    accept?: string;
    multiple?: boolean;
    maxSizeMB?: number;
    accent?: string;
    bg?: string;
    radius?: string;
    label?: string;
    subLabel?: string;
    onUpload?: (id: string) => void;
}) => React.JSX.Element;

declare const Footer: ({ logo, links, copyright, accent, bg, }: {
    logo?: string;
    links?: string[];
    copyright?: string;
    accent?: string;
    bg?: string;
}) => React.JSX.Element;

declare const ImageCard: ({ image, tag, title, description, buttonText, accent, bg, radius, onButtonClick, }: {
    image?: string;
    tag?: string;
    title?: string;
    description?: string;
    buttonText?: string;
    accent?: string;
    bg?: string;
    radius?: string;
    onButtonClick?: () => void;
}) => React.JSX.Element;

declare const ImageSlider: ({ images, accent, bg, radius, showDots, showCaption, autoPlay, }: {
    images?: {
        src: string;
        title: string;
        tag: string;
    }[];
    accent?: string;
    bg?: string;
    radius?: string;
    showDots?: boolean;
    showCaption?: boolean;
    autoPlay?: boolean;
}) => React.JSX.Element;

declare const InvoiceCard: ({ invoiceNumber, date, dueDate, from, to, items, taxRate, currency, accent, bg, radius, status, onPayClick, onDownloadClick, }: {
    invoiceNumber?: string;
    date?: string;
    dueDate?: string;
    from?: {
        name: string;
        email: string;
        address: string;
    };
    to?: {
        name: string;
        email: string;
        address: string;
    };
    items?: {
        name: string;
        qty: number;
        price: number;
    }[];
    taxRate?: number;
    currency?: string;
    accent?: string;
    bg?: string;
    radius?: string;
    status?: string;
    onPayClick?: () => void;
    onDownloadClick?: () => void;
}) => React.JSX.Element;

declare const Loader: ({ type, size, accent, bg, label, speed, }: {
    type?: string;
    size?: number;
    accent?: string;
    bg?: string;
    label?: string;
    speed?: number;
}) => React.JSX.Element;

declare const Navbar: ({ logo, links, ctaText, accent, bg, onCtaClick, onLinkClick, }: {
    logo?: string;
    links?: string[];
    ctaText?: string;
    accent?: string;
    bg?: string;
    onCtaClick?: () => void;
    onLinkClick?: (link: any) => void;
}) => React.JSX.Element;

declare const NotificationToast: ({ title, message, type, duration, accent, bg, radius, showProgress, }: {
    title?: string;
    message?: string;
    type?: string;
    duration?: number;
    accent?: string;
    bg?: string;
    radius?: string;
    showProgress?: boolean;
}) => React.JSX.Element;

declare const OTPInput: ({ length, onComplete, onCancel, accent, bg, radius, label, subLabel, errorText, resendText, onResend, }: {
    length?: number;
    onComplete?: (val: string) => void;
    onCancel?: () => void;
    accent?: string;
    bg?: string;
    radius?: string;
    label?: string;
    subLabel?: string;
    errorText?: string;
    resendText?: string;
    onResend?: () => void;
}) => React.JSX.Element;

declare const PageLoader: ({ logo, accent, bg, type, loadingText, subText, duration, onComplete, }: {
    logo?: string;
    accent?: string;
    bg?: string;
    type?: string;
    loadingText?: string;
    subText?: string;
    duration?: number;
    onComplete?: () => void;
}) => React.JSX.Element;

declare const PricingCard: ({ planName, description, price, currency, period, badgeText, ctaText, accent, bg, radius, features, onCtaClick, }: {
    planName?: string;
    description?: string;
    price?: number;
    currency?: string;
    period?: string;
    badgeText?: string;
    ctaText?: string;
    accent?: string;
    bg?: string;
    radius?: string;
    features?: string[];
    onCtaClick?: () => void;
}) => React.JSX.Element;

/**
 * ProgressBar — type prop se style change hota hai
 * type: "default" | "striped" | "circular" | "gradient" | "steps"
 */
declare const ProgressBar: ({ label, percentage, accent, bg, height, showLabel, showPercent, type, steps, }: {
    label?: string;
    percentage?: number;
    accent?: string;
    bg?: string;
    height?: number;
    showLabel?: boolean;
    showPercent?: boolean;
    type?: string;
    steps?: number;
}) => React.JSX.Element;

declare const RatingStars: ({ defaultRating, total, size, allowHalf, showLabel, showCount, reviewCount, readOnly, accent, bg, radius, onChange, }: {
    defaultRating?: number;
    total?: number;
    size?: number;
    allowHalf?: boolean;
    showLabel?: boolean;
    showCount?: boolean;
    reviewCount?: number;
    readOnly?: boolean;
    accent?: string;
    bg?: string;
    radius?: string;
    onChange?: (rating: number) => void;
}) => React.JSX.Element;

declare const ReviewCard: ({ avatar, name, rating, review, date, accent, bg, onProfileClick }: {
    avatar?: string;
    name?: string;
    rating?: number;
    review?: string;
    date?: string;
    accent?: string;
    bg?: string;
    onProfileClick?: () => void;
}) => React.JSX.Element;

declare const Sidebar: ({ logo, accent, bg, items, }: {
    logo?: string;
    accent?: string;
    bg?: string;
    items?: {
        label: string;
        icon: string;
        component: React.JSX.Element;
    }[];
}) => React.JSX.Element;

declare const StatCard: ({ title, value, numericValue, change, isPositive, icon, bg, accent, radius, showBadge, showIcon, barPercent, }: {
    title?: string;
    value?: string;
    numericValue?: number;
    change?: string;
    isPositive?: boolean;
    icon?: string;
    bg?: string;
    accent?: string;
    radius?: string;
    showBadge?: boolean;
    showIcon?: boolean;
    barPercent?: number;
}) => React.JSX.Element;

export { AnimatedButton, AnimatedForm, AvatarCard, Button, Card, Charts, ColorPicker, EcommerceCard, FileUpload, Footer, ImageCard, ImageSlider, InvoiceCard, Loader, Navbar, NotificationToast, OTPInput, PageLoader, PricingCard, ProgressBar, RatingStars, ReviewCard, Sidebar, StatCard };
