import {
    Dimensions,
    Easing,
    PanResponder,
    Platform,
    ScrollView,
    StyleSheet,
    View,
    Animated,
} from "react-native";
// import Animated, { interpolate } from 'react-native-reanimated';
import React, { useState, useEffect, useMemo, useRef } from "react";
import PropTypes from "prop-types";

const Drawer = () => {
    const { width, height } = Dimensions.get("screen");
    const anim = new Animated.Value(0);
    const [topValue, setTopValue] = useState(anim);
    const [scrolling, setScrolling] = useState(false);
    // const [drawerPosition, setDrawerPosition] = useState(null);
    const [scrollable, setScrollable] = useState(false);
    const [contentHeight, setContentHeight] = useState(0);
    const [expandable, setExpandable] = useState(false);
    const [handleBarStyle, setHandleBarStyle] = useState({});
    const [drawerStyle, setDrawerStyle] = useState({});
    const [children, setChildren] = useState(<View />);
    const [dismissFromFullHeight, setDismissFromFullHeight] = useState(false);
    const [drawerPosition, setDrawerPosition] = useState(0);
    const [onChange, setOnChange] = useState(() => {});
    let collapsedHeight = 0;
    const expandedHeight = 0;
    const maxScroll = 0;
    const scrollView = useRef();
    const DRAWER_HEIGHT =
        Platform.OS === "ios" && height > 800 ? height - 30 : height - 20;
    const BOTTOM_PADDING = Platform.OS === "ios" && height > 800 ? 25 : 0;
    useEffect(() => {
        //determine where the drawer should start at ( 'dismissed', 'collapsed', or 'expanded')
        setDrawerPosition(drawerPosition);

        //respond to gestures on the drawer and handle
    }, []);
    const panResponder = useMemo(() =>
        PanResponder.create({
            onStartShouldSetPanResponder: (event, gestureState) => true,
            onPanResponderTerminationRequest: (evt, gestureState) => false,
            onPanResponderGrant: () => {
                topValue.setOffset(topValue.__getValue());
                setTopValue(0);
            },
            onPanResponderMove: (event, gestureState) => {
                if (gestureState.dy < 0 && !scrolling) {
                    if (drawerPosition === "expanded" && scrollable) {
                        scrollView.scrollTo({
                            x: 0,
                            y: Math.min(-gestureState.dy, maxScroll),
                            animated: false,
                        });
                    } else if (!expandable && scrollable) {
                        scrollView.scrollTo({
                            x: 0,
                            y: Math.min(-gestureState.dy, maxScroll * -1),
                            animated: false,
                        });
                    } else if (expandable) {
                        topValue.setValue(gestureState.dy);
                    }
                } else {
                    topValue.setValue(Math.max(gestureState.dy, 0));
                }
            },
            onPanResponderRelease: (event, gestureState) => {
                if (
                    drawerPosition === "expanded" &&
                    gestureState.dy < 0 &&
                    !crolling &&
                    scrollable
                ) {
                    setScrolling(true);
                } else if (gestureState.dy < 0 && !scrolling && !expandable) {
                    setScrolling(true);
                } else {
                    if (gestureState.dy > 40 && dismissFromFullHeight) {
                        dismissDrawer();
                    } else if (
                        gestureState.dy > 10 &&
                        drawerPosition === "collapsed"
                    ) {
                        dismissDrawer();
                    } else if (gestureState.dy > 40) {
                        collapseDrawer();
                    } else if (gestureState.dy < -40 && expandable) {
                        expandDrawer();
                    }
                    if (topValue.__getValue() < 0) {
                        topValue.setOffset(0);
                        setTopValue(0);
                    }
                }
            },
        })
    );
    function moveDrawer(drawerPosition) {
        if (drawerPosition === "expanded") {
            expandDrawer();
        } else if (drawerPosition === "collapsed") {
            collapseDrawer();
        } else if (drawerPosition === "dismissed") {
            dismissDrawer();
        }
    }

    function collapseDrawer() {
        onChange("collapsed");
        setDrawerPosition("collapsed");
        topValue.flattenOffset();
        Animated.spring(topValue, {
            toValue: collapsedHeight,
            duration: 200,
        }).start();
    }

    function expandDrawer() {
        onChange("expanded");
        setDrawerPosition("expanded");
        topValue.flattenOffset();
        Animated.spring(topValue, {
            toValue: expandedHeight,
            duration: 200,
        }).start();
    }

    function dismissDrawer() {
        onChange("dismissed");
        setDrawerPosition("dismissed");
        topValue.flattenOffset();
        Animated.timing(topValue, {
            toValue: height,
            duration: 200,
        }).start();
    }

    // useEffect(() => {
    // 	if (drawerPosition !== drawerPosition) {
    // 		moveDrawer(newProps.drawerPosition);
    // 	}
    // }, [newProps]);

    const checkScrollPosition = (event) => {
        //if the user scolls up close enough to the top, snap to the top poisition and re-activate the touch responders on the drawer
        if (event.nativeEvent.contentOffset.y < 30) {
            scrollView.scrollTo({ x: 0, y: 0, animated: true });
            setScrolling(false);
        }
    };

    const measureView = (e) => {
        let { layout } = e.nativeEvent;

        //set the collapsed height to the height of the content or 250, whichever is smaller
        collapsedHeight = DRAWER_HEIGHT - Math.min(layout.height, 250);

        if (expandable && layout.height > DRAWER_HEIGHT) {
            tmaxScroll = layout.height - DRAWER_HEIGHT;

            setScrollable(true);
            setContentHeight(layout.height);
        } else if (!expandable && layout.height > 250) {
            const maxScroll = 250 - layout.height;
            setScrollable(true);
            setContentHeight(layout.height);
        } else {
            setScrollable(false);
        }

        if (drawerPosition === "expanded") {
            setTopValue(expandedHeight);
        } else if (drawerPosition === "collapsed") {
            setTopValue(collapsedHeight);
        } else if (drawerPosition === "dismissed") {
            setTopValue(height);
        }
    };

    // let yPosition = topValue.interpolate({
    // 	inputRange: [0, height],
    // 	outputRange: [0, height],
    // 	extrapolate: 'clamp',
    // });

    return (
        <Animated.View
            style={[
                styles.drawerContainer,
                { top: 0, height: expandable ? DRAWER_HEIGHT : 250 },
            ]}
        >
            <View style={styles.handleContainer} {...panResponder.panHandlers}>
                <View style={[styles.handleBar, handleBarStyle]} />
            </View>
            <View style={styles.scrollContainer}>
                <View style={[styles.clipCorners, drawerStyle]}>
                    <ScrollView
                        scrollEnabled={scrollable}
                        bounces={false}
                        horizontal={false}
                        onScrollBeginDrag={(_) => setScrolling(true)}
                        onScrollEndDrag={(event) => checkScrollPosition(event)}
                        onMomentumScrollEnd={(event) =>
                            checkScrollPosition(event)
                        }
                        ref={(ref) => scrollView}
                        directionalLockEnabled
                        showsVerticalScrollIndicator={false}
                        scrollEventThrottle={20}
                    >
                        <View onLayout={(event) => measureView(event)}>
                            {children}
                        </View>
                    </ScrollView>
                </View>
            </View>
            <View
                {...panResponder.panHandlers}
                pointerEvents={scrolling ? "none" : "auto"}
                style={[
                    styles.drawerContainer,
                    { top: -30, height: expandable ? DRAWER_HEIGHT : 250 },
                ]}
            />
        </Animated.View>
    );
};

Drawer.propTypes = {
    children: PropTypes.element,
    dimissFromFullHeight: PropTypes.bool,
    expandable: PropTypes.bool,
    drawerPosition: PropTypes.string,
    handleBarStyle: PropTypes.object,
    drawerStyle: PropTypes.object,

    //callbacks
    onChange: PropTypes.func,
};

Drawer.defaultProps = {
    // children: <View />,
    // dismissFromFullHeight: false,
    // expandable: true,
    // drawerPosition: 'collapsed',
    // handleBarStyle: {},
    // drawerStyle: {},
    //callbacks
    // onChange: () => {},
};

const styles = StyleSheet.create({
    drawerContainer: {
        position: "absolute",
        paddingTop: 30,
        width: Dimensions.get("screen").width,
        marginTop: Platform.OS === "ios" && height > 800 ? 30 : 20,
    },
    scrollContainer: {
        shadowColor: "rgba(0,0,0,0.5)",
        shadowOffset: {
            width: 0,
            height: -4,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4.65,
        elevation: 8,
    },
    clipCorners: {
        borderTopRightRadius: 16,
        borderTopLeftRadius: 16,
        overflow: "hidden",
        paddingBottom:
            Platform.OS === "ios" && Dimensions.get("screen").height > 800
                ? 25
                : 0,
        backgroundColor: "white",
    },
    handleContainer: {
        height: 40,
        position: "absolute",
        zIndex: 10,
        top: 0,
        width: Dimensions.get("screen").width,
        paddingTop: 18,
        alignItems: "center",
    },
    handleBar: {
        height: 6,
        width: 55,
        borderRadius: 100,
        backgroundColor: "rgba(255,255,255,0.5)",
    },
});

export default Drawer;
