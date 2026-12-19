import React, { useState } from 'react';
import { LayoutChangeEvent, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Svg, { Circle, Defs, Line, LinearGradient, Path, Stop, Text as SvgText } from 'react-native-svg';
import { colors } from '../theme/colors';

interface Point {
  label: string;
  value: number;
}

interface PriceTrendChartProps {
  data: Point[];
  hint: string;
}

export const PriceTrendChart: React.FC<PriceTrendChartProps> = ({ data, hint }) => {
  const [chartWidth, setChartWidth] = useState(310);
  const [selectedIndex, setSelectedIndex] = useState(data.length - 1);

  const safeIndex = Math.min(selectedIndex, data.length - 1);
  const activePoint = data[safeIndex] ?? data[0];

  const height = 190;
  const padLeft = 40;
  const padRight = 16;
  const padTop = 18;
  const padBottom = 30;
  const innerW = Math.max(chartWidth - padLeft - padRight, 160);
  const innerH = height - padTop - padBottom;

  const values = data.map((d) => d.value);
  const minVal = Math.floor(Math.min(...values) - 0.8);
  const maxVal = Math.ceil(Math.max(...values) + 0.8);
  const range = Math.max(maxVal - minVal, 1);

  const coords = data.map((d, idx) => {
    const x = padLeft + (data.length === 1 ? innerW / 2 : (idx / (data.length - 1)) * innerW);
    const y = padTop + ((maxVal - d.value) / range) * innerH;
    return { ...d, x, y };
  });

  const linePath = coords
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${(
    padTop + innerH
  ).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(padTop + innerH).toFixed(1)} Z`;

  const yTicks = [maxVal, (maxVal + minVal) / 2, minVal];

  const handleLayout = (e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    if (w > 0) setChartWidth(w);
  };

  return (
    <View onLayout={handleLayout}>
      <View style={styles.calloutRow}>
        <View>
          <Text style={styles.calloutLabel}>{activePoint?.label}</Text>
          <Text style={styles.calloutValue}>₱{activePoint?.value.toFixed(2)}/kg</Text>
        </View>
        <Text style={styles.hintText}>{hint}</Text>
      </View>

      <Svg width={chartWidth} height={height}>
        <Defs>
          <LinearGradient id="agriAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor={colors.sage} stopOpacity="0.28" />
            <Stop offset="100%" stopColor={colors.sage} stopOpacity="0.02" />
          </LinearGradient>
        </Defs>

        {/* Horizontal gridlines */}
        {yTicks.map((tick, idx) => {
          const y = padTop + ((maxVal - tick) / range) * innerH;
          return (
            <React.Fragment key={idx}>
              <Line
                x1={padLeft}
                y1={y}
                x2={chartWidth - padRight}
                y2={y}
                stroke={colors.border}
                strokeDasharray="4,4"
                strokeWidth={1}
              />
              <SvgText
                x={padLeft - 6}
                y={y + 4}
                textAnchor="end"
                fontSize={10}
                fill={colors.muted}
                fontWeight="600"
              >
                ₱{tick.toFixed(0)}
              </SvgText>
            </React.Fragment>
          );
        })}

        {/* Area & Line */}
        <Path d={areaPath} fill="url(#agriAreaGrad)" />
        <Path d={linePath} fill="none" stroke={colors.primary} strokeWidth={2.8} />

        {/* Points & X-axis labels */}
        {coords.map((pt, idx) => {
          const isSelected = idx === safeIndex;
          const showLabel =
            data.length <= 6 || idx === 0 || idx === data.length - 1 || idx % 2 === 0;
          return (
            <React.Fragment key={pt.label}>
              <Circle
                cx={pt.x}
                cy={pt.y}
                r={isSelected ? 6.5 : 4}
                fill={isSelected ? colors.primary : colors.surface}
                stroke={colors.primary}
                strokeWidth={2.5}
              />
              {showLabel && (
                <SvgText
                  x={pt.x}
                  y={height - 8}
                  textAnchor="middle"
                  fontSize={10}
                  fill={isSelected ? colors.primary : colors.muted}
                  fontWeight={isSelected ? '800' : '600'}
                >
                  {pt.label}
                </SvgText>
              )}
            </React.Fragment>
          );
        })}
      </Svg>

      {/* Large farmer-friendly point selector strip */}
      <View style={styles.selectorRow}>
        {data.map((pt, idx) => {
          const active = idx === safeIndex;
          return (
            <TouchableOpacity
              key={pt.label}
              onPress={() => setSelectedIndex(idx)}
              style={[styles.selectorChip, active && styles.selectorChipActive]}
            >
              <Text style={[styles.selectorChipText, active && styles.selectorChipTextActive]}>
                {pt.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  calloutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 8,
  },
  calloutLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.muted,
  },
  calloutValue: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.primary,
  },
  hintText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.muted,
  },
  selectorRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 6,
  },
  selectorChip: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: colors.canvas,
    borderWidth: 1,
    borderColor: colors.border,
  },
  selectorChipActive: {
    backgroundColor: colors.primarySoft,
    borderColor: colors.primary,
  },
  selectorChipText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.muted,
  },
  selectorChipTextActive: {
    color: colors.primary,
    fontWeight: '800',
  },
});
