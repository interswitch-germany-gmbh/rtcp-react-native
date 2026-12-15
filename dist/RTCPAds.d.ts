import { Component } from "react";
import { FlatListProps, NativeScrollEvent, NativeSyntheticEvent, StyleProp, TouchableOpacityProps, ViewStyle } from "react-native";
/** One ad as delivered by the RTCP server (only the fields the components read are typed). */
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
export interface RTCPAdImageProps extends RTCPAdImageBaseProps {
    /** The zone id as the RTCP server knows it; apps usually read it from their env config as a string. */
    zoneId: number | string;
    /** Receives the ad as delivered by the server; type the parameter with your own ad type if you like. */
    onLoad?: (ad: any) => void;
}
export interface RTCPAdsCarouselProps extends Partial<FlatListProps<any>> {
    /** The zone id as the RTCP server knows it; apps usually read it from their env config as a string. */
    zoneId: number | string;
    onLoad?: (ads: any[]) => void;
    styles?: AdStyles;
    /** Props passed to every `RTCPAdImageBase` of the carousel. */
    itemProps?: Partial<RTCPAdImageBaseProps>;
    hideIndicatorDots?: boolean;
}
export declare class RTCPAdImage extends Component<RTCPAdImageProps, {
    adJson: RTCPAd;
}> {
    state: {
        adJson: RTCPAd;
    };
    componentDidMount(): Promise<void>;
    render(): import("react/jsx-runtime").JSX.Element;
}
export declare class RTCPAdsCarousel extends Component<RTCPAdsCarouselProps, {
    adsJson: RTCPAd[];
    currentSlide: number;
}> {
    state: {
        adsJson: RTCPAd[];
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