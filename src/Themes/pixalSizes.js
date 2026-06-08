import {Dimensions, PixelRatio} from 'react-native';
const {width, height} = Dimensions.get('window');
const [shortDimension, longDimension] =
  width < height ? [width, height] : [height, width];
const guidelineBaseWidth = 375;
const guidelineBaseHeight = 812;

export const rWidth = size => (shortDimension / guidelineBaseWidth) * size;
export const rHeight = size => (longDimension / guidelineBaseHeight) * size;
