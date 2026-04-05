import ReactECharts from 'echarts-for-react'
import { formatCompactCurrency } from '../../utils/utils'

const axisLabelMap = {
	0: '$0',
	62500: '$2K',
	125000: '$10K',
	187500: '$50K',
	250000: '$250K',
}

const WeeklyComparisonChart = ({ categories, thisWeekData, lastWeekData }) => {
	const primaryColor = typeof window !== 'undefined'
		? getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim() || '#299d91'
		: '#299d91'
	const secondaryColor = typeof window !== 'undefined'
		? getComputedStyle(document.documentElement).getPropertyValue('--secondary-color').trim() || '#e8e8e8'
		: '#e8e8e8'

	const option = {
		animation: false,
		grid: {
			left: 58,
			right: 12,
			top: 8,
			bottom: 28,
		},
		xAxis: {
			type: 'category',
			data: categories,
			axisTick: { show: false },
			axisLine: {
				lineStyle: {
					color: '#EDEDED',
				},
			},
			axisLabel: {
				color: '#9F9F9F',
				fontSize: 14,
				fontWeight: 400,
				lineHeight: 20,
				margin: 12,
			},
		},
		yAxis: {
			type: 'value',
			min: 0,
			max: 250000,
			interval: 62500,
			splitNumber: 4,
			axisLine: { show: false },
			axisTick: { show: false },
			splitLine: {
				lineStyle: {
					color: '#F0F0F0',
				},
			},
			axisLabel: {
				color: '#9F9F9F',
				fontSize: 14,
				fontWeight: 400,
				lineHeight: 20,
				margin: 16,
				formatter: (value) => axisLabelMap[value] ?? '',
			},
		},
		series: [
			{
				name: 'Last week',
				type: 'bar',
				data: lastWeekData,
				barWidth: 20,
				barGap: '35%',
				itemStyle: {
					color: secondaryColor,
					borderRadius: [4, 4, 0, 0],
				},
				emphasis: {
					disabled: false,
					itemStyle: {
						color: secondaryColor,
						borderRadius: [4, 4, 0, 0],
					},
				},
			},
			{
				name: 'This week',
				type: 'bar',
				data: thisWeekData,
				barWidth: 20,
				itemStyle: {
					color: primaryColor,
					borderRadius: [4, 4, 0, 0],
				},
				emphasis: {
					disabled: false,
					itemStyle: {
						color: primaryColor,
						borderRadius: [4, 4, 0, 0],
					},
				},
			},
		],
		tooltip: {
			show: true,
			trigger: 'axis',
			axisPointer: {
				type: 'shadow',
			},
			backgroundColor: '#FFFFFF',
			borderColor: '#E8E8E8',
			borderWidth: 1,
			textStyle: {
				color: '#525256',
				fontSize: 12,
			},
			formatter: (params) => {
				const items = Array.isArray(params) ? params : [params]
				const categoryLabel = items[0]?.axisValueLabel ?? ''

				const rows = items
					.map(({ marker, seriesName, value }) => `${marker} ${seriesName}: ${formatCompactCurrency(value)}`)
					.join('<br/>')

				return `${categoryLabel}<br/>${rows}`
			},
		},
	}

	return (
		<div className="statistics-chart-scroll h-full w-full min-w-0 max-w-full overflow-x-auto">
			<div className="h-full min-w-160 sm:min-w-0 sm:w-full">
				<ReactECharts option={option} style={{ height: '200px', width: '100%' }} opts={{ renderer: 'svg' }} />
			</div>
		</div>
	)
}

export default WeeklyComparisonChart