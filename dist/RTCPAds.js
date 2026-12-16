import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Component } from "react";
import { Dimensions, FlatList, Linking, TouchableOpacity, View, } from "react-native";
import FastImage from '@d11/react-native-fast-image';
import RTCPApi from "./RTCPApi.js";
import { adDefaultStyles } from "./styles";
export class RTCPAdImage extends Component {
    state = { adJson: {} };
    async componentDidMount() {
        const adJson = (await RTCPApi.getAdForZone(this.props.zoneId, this.props.params));
        this.setState({ adJson });
        this.props.onLoad?.(adJson);
    }
    render() {
        return (_jsx(RTCPAdImageBase, { adJson: this.state.adJson, ...this.props }));
    }
}
export class RTCPAdsCarousel extends Component {
    state = {
        adsJson: [],
        currentSlide: 0,
    };
    async componentDidMount() {
        const adsJson = (await RTCPApi.getAllAdsForZone(this.props.zoneId, this.props.params));
        this.setState({ adsJson });
        this.props.onLoad?.(adsJson);
    }
    onScroll = (event) => {
        const slideSize = event.nativeEvent.layoutMeasurement.width;
        const decimalIndex = event.nativeEvent.contentOffset.x / slideSize;
        const roundIndex = Math.round(decimalIndex);
        const distance = Math.abs(roundIndex - decimalIndex);
        const swipedFarEnough = distance > 0.4;
        if (this.state.currentSlide !== roundIndex && !swipedFarEnough) {
            this.setState({ currentSlide: roundIndex });
        }
    };
    renderItem = ({ item }) => (_jsx(RTCPAdImageBase, { adJson: item, styles: this.props.styles, ...this.props.itemProps }));
    renderIndicatorDots = () => (_jsx(View, { style: [adDefaultStyles.indicatorContainer, this.props.styles?.indicatorContainer], children: this.state.adsJson.map((_, i) => (_jsx(View, { style: [adDefaultStyles.indicatorDot,
                (this.state.currentSlide === i
                    ? [adDefaultStyles.indicatorDotActive, this.props.styles?.indicatorDotActive]
                    : [adDefaultStyles.indicatorDotInactive, this.props.styles?.indicatorDotInactive])] }, i.toString()))) }));
    render() {
        return (_jsxs(View, { children: [_jsx(FlatList, { data: this.state.adsJson, renderItem: this.renderItem, keyExtractor: (item) => String(item.bannerid), horizontal: true, showsHorizontalScrollIndicator: false, pagingEnabled: true, decelerationRate: "fast", snapToAlignment: "start", snapToInterval: Dimensions.get('window').width, onScroll: this.onScroll, style: [adDefaultStyles.adsCarousel, this.props.styles?.adsCarousel], ...this.props }), !this.props.hideIndicatorDots && this.renderIndicatorDots()] }));
    }
}
export class RTCPAdImageBase extends Component {
    async openUrl(url) {
        try {
            const can = await Linking.canOpenURL(url);
            if (can) {
                await Linking.openURL(url);
            }
            else {
                RTCPApi.log(`AdImage openUrl error: Cannot open URL ${url}`);
            }
        }
        catch (error) {
            RTCPApi.log('AdImage openUrl error: ' + error.message);
        }
    }
    render() {
        // allow FastImage settings within 'source' from parent without overriding source.uri
        const { source, ...props } = this.props;
        return (_jsx(TouchableOpacity, { onPress: () => this.openUrl(props.adJson?.url || ''), style: [adDefaultStyles.adImageWrapper, this.props.styles?.adImageWrapper], ...props.touchableProps, children: _jsx(FastImage, { source: { uri: props.adJson?.imageurl, ...source }, style: [{ aspectRatio: (Number(props.adJson?.width) / Number(props.adJson?.height)) || 0 }, adDefaultStyles.adImage, this.props.styles?.adImage, props.style], ...props.imageProps }) }));
    }
}
//# sourceMappingURL=RTCPAds.js.map