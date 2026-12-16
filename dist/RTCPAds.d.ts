import { Component } from "react";
import { FlatListProps, NativeScrollEvent, NativeSyntheticEvent, StyleProp, TouchableOpacityProps, ViewStyle } from "react-native";
export interface RTCPAd {
    bannerid?: string | number;
    url?: string;
    imageurl?: string;
    width?: string | number;
    height?: string | number;
    [key: string]: any;
}
type AdStyles = {
    [key: string]: StyleProp<ViewStyle> | any;
};
export interface RTCPAdImageBaseProps {
    adJson?: RTCPAd;
    styles?: AdStyles;
    style?: any;
    /** FastImage settings; `source.uri` is always taken from the ad. */
    source?: Record<string, any>;
    imageProps?: Record<string, any>;
    touchableProps?: TouchableOpacityProps;
}
export interface RTCPAdImageProps<T extends RTCPAd = RTCPAd> extends RTCPAdImageBaseProps {
    zoneId: number | string;
    params?: Record<string, string | number | boolean>;
    onLoad?: (ad: T) => void;
}
/** `T` is the ad type your app uses; it defaults to `RTCPAd` and is inferred from `renderItem` / `onLoad`. */
export interface RTCPAdsCarouselProps<T extends RTCPAd = RTCPAd> extends Partial<FlatListProps<T>> {
    zoneId: number | string;
    params?: Record<string, string | number | boolean>;
    onLoad?: (ads: T[]) => void;
    styles?: AdStyles;
    /** Props passed to every `RTCPAdImageBase` of the carousel. */
    itemProps?: Partial<RTCPAdImageBaseProps>;
    hideIndicatorDots?: boolean;
}
export declare class RTCPAdImage<T extends RTCPAd = RTCPAd> extends Component<RTCPAdImageProps<T>, {
    adJson: T;
}> {
    state: {
        adJson: T;
    };
    componentDidMount(): Promise<void>;
    render(): import("react/jsx-runtime").JSX.Element;
}
export declare class RTCPAdsCarousel<T extends RTCPAd = RTCPAd> extends Component<RTCPAdsCarouselProps<T>, {
    adsJson: T[];
    currentSlide: number;
}> {
    state: {
        adsJson: T[];
        currentSlide: number;
    };
    componentDidMount(): Promise<void>;
    onScroll: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
    renderItem: ({ item }: {
        item: RTCPAd;
    }) => import("react/jsx-runtime").JSX.Element;
    renderIndicatorDots: () => import("react/jsx-runtime").JSX.Element;
    render(): import("react/jsx-runtime").JSX.Element;
}
export declare class RTCPAdImageBase extends Component<RTCPAdImageBaseProps> {
    openUrl(url: string): Promise<void>;
    render(): import("react/jsx-runtime").JSX.Element;
}
export {};
//# sourceMappingURL=RTCPAds.d.ts.map