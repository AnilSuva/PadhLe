import React from 'react';
import {
  VisCompressionMetrics,
  VisModelingCoding,
  VisEntropyCalc,
  VisMarkovModel,
  VisUdcPrefix,
} from './Chapter1Visuals';
import {
  VisHuffmanTree,
  VisAdaptiveHuffman,
  VisGolombRice,
  VisTunstallTree,
  VisHuffmanApps,
  VisArithmeticCoding,
  VisHuffmanVsArithmetic,
} from './Chapter2Visuals';
import {
  VisDigramDictionary,
  VisLz77,
  VisLz78Lzw,
  VisDictApps,
} from './Chapter3Visuals';
import {
  VisPpm,
  VisBwt,
  VisMtf,
  VisOldJpeg,
  VisCalic,
  VisJpegLs,
  VisRle,
  VisSnrDistortion,
  VisScalarQuantizer,
  VisAdaptiveQuantizer,
  VisEntropyQuantizer,
  VisVqVsSq,
  VisLbg,
} from './Chapter456Visuals';

export const VisualRenderer: React.FC<{ visualId: string }> = ({ visualId }) => {
  switch (visualId) {
    case 'vis-compression-metrics':
      return <VisCompressionMetrics />;
    case 'vis-modeling-coding':
      return <VisModelingCoding />;
    case 'vis-entropy-calc':
      return <VisEntropyCalc />;
    case 'vis-markov-model':
      return <VisMarkovModel />;
    case 'vis-udc-prefix':
      return <VisUdcPrefix />;
    case 'vis-huffman-tree':
      return <VisHuffmanTree />;
    case 'vis-adaptive-huffman':
      return <VisAdaptiveHuffman />;
    case 'vis-golomb-rice':
      return <VisGolombRice />;
    case 'vis-tunstall-tree':
      return <VisTunstallTree />;
    case 'vis-huffman-apps':
      return <VisHuffmanApps />;
    case 'vis-arithmetic-coding':
      return <VisArithmeticCoding />;
    case 'vis-huffman-vs-arithmetic':
      return <VisHuffmanVsArithmetic />;
    case 'vis-digram-dictionary':
      return <VisDigramDictionary />;
    case 'vis-lz77':
      return <VisLz77 />;
    case 'vis-lz78-lzw':
      return <VisLz78Lzw />;
    case 'vis-dict-apps':
      return <VisDictApps />;
    case 'vis-ppm':
      return <VisPpm />;
    case 'vis-bwt':
      return <VisBwt />;
    case 'vis-mtf':
      return <VisMtf />;
    case 'vis-old-jpeg':
      return <VisOldJpeg />;
    case 'vis-calic':
      return <VisCalic />;
    case 'vis-jpeg-ls':
      return <VisJpegLs />;
    case 'vis-rle':
      return <VisRle />;
    case 'vis-snr-distortion':
      return <VisSnrDistortion />;
    case 'vis-scalar-quantizer':
      return <VisScalarQuantizer />;
    case 'vis-adaptive-quantizer':
      return <VisAdaptiveQuantizer />;
    case 'vis-entropy-quantizer':
      return <VisEntropyQuantizer />;
    case 'vis-vq-vs-sq':
      return <VisVqVsSq />;
    case 'vis-lbg':
      return <VisLbg />;
    default:
      return null;
  }
};
