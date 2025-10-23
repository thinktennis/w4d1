"use client";

import React, { useEffect } from 'react';
import * as echarts from 'echarts';

const Page = () => {
  useEffect(() => {
    // 初始化图表
    const lineChart = echarts.init(document.getElementById('line-chart'));
    const barChart = echarts.init(document.getElementById('bar-chart'));
    const pieChart = echarts.init(document.getElementById('pie-chart'));
    const klineChart = echarts.init(document.getElementById('kline-chart'));

    // 1. DeFi中借贷业务的TVL变化（折线图）
    const lineOption = {
      title: {
        text: 'DeFi中借贷业务的TVL变化',
      },
      tooltip: {},
      xAxis: {
        type: 'category',
        data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
      },
      yAxis: {
        type: 'value',
      },
      series: [{
        name: 'TVL',
        type: 'line',
        data: [120, 132, 101, 134, 90, 230, 210],
      }],
    };
    lineChart.setOption(lineOption);

    // 2. 不同DEX的交易量比较（柱状图）
    const barOption = {
      title: {
        text: '不同DEX的交易量比较',
      },
      tooltip: {},
      xAxis: {
        type: 'category',
        data: ['Uniswap', 'SushiSwap', 'PancakeSwap', 'Curve', 'Balancer'],
      },
      yAxis: {
        type: 'value',
      },
      series: [{
        name: '交易量',
        type: 'bar',
        data: [220, 182, 191, 234, 290],
      }],
    };
    barChart.setOption(barOption);

    // 3. LINK前10持仓地址的份额比较（饼图）
    const pieOption = {
      title: {
        text: 'LINK前10持仓地址的份额比较',
        subtext: '数据来自区块链',
        left: 'center',
      },
      tooltip: {
        trigger: 'item',
      },
      series: [{
        name: '持仓地址',
        type: 'pie',
        radius: '50%',
        data: [
          { value: 335, name: '地址1' },
          { value: 310, name: '地址2' },
          { value: 234, name: '地址3' },
          { value: 135, name: '地址4' },
          { value: 1548, name: '地址5' },
          { value: 300, name: '地址6' },
          { value: 250, name: '地址7' },
          { value: 200, name: '地址8' },
          { value: 400, name: '地址9' },
          { value: 100, name: '地址10' },
        ],
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)',
          },
        },
      }],
    };
    pieChart.setOption(pieOption);

    // 4. LINK代币价格走向（K线图）
    const klineOption = {
      title: {
        text: 'LINK代币价格走向',
      },
      tooltip: {
        trigger: 'axis',
      },
      xAxis: {
        type: 'category',
        data: ['2021-01-01', '2021-01-02', '2021-01-03', '2021-01-04', '2021-01-05'],
      },
      yAxis: {
        type: 'value',
      },
      series: [{
        name: '价格',
        type: 'candlestick',
        data: [
          [220, 250, 210, 240],
          [330, 350, 300, 320],
          [310, 330, 290, 300],
          [400, 420, 380, 390],
          [430, 450, 420, 440],
        ],
      }],
    };
    klineChart.setOption(klineOption);

    // 窗口调整时响应式
    window.addEventListener('resize', () => {
      lineChart.resize();
      barChart.resize();
      pieChart.resize();
      klineChart.resize();
    });

    // 清理函数
    return () => {
      lineChart.dispose();
      barChart.dispose();
      pieChart.dispose();
      klineChart.dispose();
    };
  }, []);

  return (
    <div>
      <div id="line-chart" style={{ width: '600px', height: '400px' }}></div>
      <div id="bar-chart" style={{ width: '600px', height: '400px' }}></div>
      <div id="pie-chart" style={{ width: '600px', height: '400px' }}></div>
      <div id="kline-chart" style={{ width: '600px', height: '400px' }}></div>
    </div>
  );
};

export default Page;
