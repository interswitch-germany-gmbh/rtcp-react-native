import React, { Component } from "react";
import {
    Dimensions,
    FlatList,
    FlatListProps,
    Linking,
    NativeScrollEvent,
    NativeSyntheticEvent,
    StyleProp,
    TouchableOpacity,
    TouchableOpacityProps,
    View,
    ViewStyle,
} from "react-native";
import FastImage from '@d11/react-native-fast-image';
import RTCPApi from "./RTCPApi.js";
import { adDefaultStyles } from "./styles";

export interface RTCPAd {
    bannerid?: string | number;
    url?: string;
    imageurl?: string;
    width?: string | number;
    height?: string | number;
    [key: string]: any;
}

type AdStyles = { [key: string]: StyleProp<ViewStyle> | any };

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

export class RTCPAdImage<T extends RTCPAd = RTCPAd> extends Component<RTCPAdImageProps<T>, { adJson: T }> {
    state = { adJson: {} as T };

    async componentDidMount() {
        const adJson = (await RTCPApi.getAdForZone(this.props.zoneId, this.props.params)) as T;
        this.setState({ adJson });
        this.props.onLoad?.(adJson);
    }

    render() {
        return (
            <RTCPAdImageBase
                adJson={this.state.adJson}
                {...this.props}
            />
        );
    }
}

export class RTCPAdsCarousel<T extends RTCPAd = RTCPAd> extends Component<RTCPAdsCarouselProps<T>, { adsJson: T[]; currentSlide: number }> {
    state = {
        adsJson: [] as T[],
        currentSlide: 0,
    };

    async componentDidMount() {
        const adsJson = (await RTCPApi.getAllAdsForZone(this.props.zoneId, this.props.params)) as unknown as T[];
        this.setState({ adsJson });
        this.props.onLoad?.(adsJson);
    }

    onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        const slideSize = event.nativeEvent.layoutMeasurement.width;
        const decimalIndex = event.nativeEvent.contentOffset.x / slideSize;

        const roundIndex = Math.round(decimalIndex);
        const distance = Math.abs(roundIndex - decimalIndex);
        const swipedFarEnough = distance > 0.4;

        if (this.state.currentSlide !== roundIndex && !swipedFarEnough) {
            this.setState({ currentSlide: roundIndex });
        }
    };

    renderItem = ({ item }: { item: RTCPAd }) => (
        <RTCPAdImageBase
            adJson={item}
            styles={this.props.styles}
            {...this.props.itemProps}
        />
    );

    renderIndicatorDots = () => (
        <View style={[adDefaultStyles.indicatorContainer, this.props.styles?.indicatorContainer]}>
            {this.state.adsJson.map((_, i) => (
                <View
                    key={i.toString()}
                    style={[adDefaultStyles.indicatorDot,
                        (this.state.currentSlide === i
                            ? [adDefaultStyles.indicatorDotActive, this.props.styles?.indicatorDotActive]
                            : [adDefaultStyles.indicatorDotInactive, this.props.styles?.indicatorDotInactive])]} />
            ))}
        </View>
    );

    render() {
        return (
            <View>
                <FlatList
                    data={this.state.adsJson}
                    renderItem={this.renderItem}
                    keyExtractor={(item) => String(item.bannerid)}
                    horizontal={true}
                    showsHorizontalScrollIndicator={false}
                    pagingEnabled
                    decelerationRate="fast"
                    snapToAlignment="start"
                    snapToInterval={Dimensions.get('window').width}
                    onScroll={this.onScroll}
                    style={[adDefaultStyles.adsCarousel, this.props.styles?.adsCarousel]}
                    {...(this.props as any)}
                />
                {!this.props.hideIndicatorDots && this.renderIndicatorDots()}
            </View>
        );
    }
}

export class RTCPAdImageBase extends Component<RTCPAdImageBaseProps> {
    async openUrl(url: string) {
        try {
            const can = await Linking.canOpenURL(url);
            if (can) {
                await Linking.openURL(url);
            } else {
                RTCPApi.log(`AdImage openUrl error: Cannot open URL ${url}`);
            }
        } catch (error) {
            RTCPApi.log('AdImage openUrl error: ' + (error as Error).message);
        }
    }

    render() {
        // allow FastImage settings within 'source' from parent without overriding source.uri
        const { source, ...props } = this.props;
        return (
            <TouchableOpacity
                onPress={() => this.openUrl(props.adJson?.url || '')}
                style={[adDefaultStyles.adImageWrapper, this.props.styles?.adImageWrapper]}
                {...props.touchableProps}>
                <FastImage
                    source={{ uri: props.adJson?.imageurl, ...source }}
                    style={[{ aspectRatio: (Number(props.adJson?.width) / Number(props.adJson?.height)) || 0 }, adDefaultStyles.adImage, this.props.styles?.adImage, props.style]}
                    {...props.imageProps}
                />
            </TouchableOpacity>
        );
    }
}
