import ReactECharts from 'echarts-for-react'
import { formatCompactCurrency } from '../../utils/utils'

const GoalProgressChart = ({ achievedAmount, targetAmount }) => {
	const safeTargetAmount = Number(targetAmount) || 0
	const safeAchievedAmount = Number(achievedAmount) || 0
	const chartValue = Math.min(safeAchievedAmount, safeTargetAmount)
	const primaryColor = typeof window !== 'undefined'
		? getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim() || '#299d91'
		: '#299d91'

	const option = {
		animation: false,
		grid: {
			left: 0,
			right: 0,
			top: 0,
			bottom: 0,
		},
		series: [
			{
				type: 'gauge',
				startAngle: 180,
				endAngle: 0,
				min: 0,
				max: safeTargetAmount,
				center: ['50%', '82%'],
				radius: '94%',
				progress: {
					show: true,
					width: 13,
					roundCap: true,
					itemStyle: {
						color: '#E8E8E8',
					},
				},
				emphasis: {
					disabled: true,
				},
				axisLine: {
					lineStyle: {
						width: 0,
					},
				},
				pointer: { show: false },
				anchor: { show: false },
				splitLine: { show: false },
				axisTick: { show: false },
				axisLabel: { show: false },
				title: { show: false },
				detail: { show: false },
				data: [{ value: safeTargetAmount }],
			},
			{
				type: 'gauge',
				startAngle: 180,
				endAngle: 0,
				min: 0,
				max: safeTargetAmount,
				center: ['50%', '82%'],
				radius: '94%',
				progress: {
					show: true,
					width: 13,
					roundCap: true,
					itemStyle: {
						color: primaryColor,
					},
				},
				emphasis: {
					disabled: true,
				},
				axisLine: {
					lineStyle: {
						width: 0,
					},
				},
				pointer: {
					show: true,
					icon: 'path://M0 -56 L4 0 L0 -6 L-4 0 Z',
					length: '58%',
					width: 5,
					itemStyle: {
						color: primaryColor,
					},
				},
				anchor: {
					show: true,
					size: 13,
					itemStyle: {
						color: primaryColor,
						borderColor: primaryColor,
					},
				},
				splitLine: { show: false },
				axisTick: { show: false },
				axisLabel: { show: false },
				title: { show: false },
				detail: { show: false },
				data: [{ value: chartValue }],
			},
		],
	}

	return (
		<div className="-mt-16.25 flex w-full min-w-0 flex-col justify-center">
			<div className="h-38 w-full">
				<ReactECharts option={option} style={{ height: '100%', width: '100%' }} opts={{ renderer: 'svg' }} />
			</div>
			<div className="mt-1.5 mx-auto flex w-[85%] items-center justify-between text-[0.75rem] font-medium leading-4 tracking-[0] text-[#D1D1D1]">
				<span className="text-center">$0</span>
				<span className="text-center text-[1rem] font-semibold leading-6 tracking-[0] text-[#191919]">
					{formatCompactCurrency(chartValue).replace('$', '')}
				</span>
				<span className="text-center">{formatCompactCurrency(safeTargetAmount)}</span>
			</div>
			<p className="mt-1 text-center text-[0.75rem] font-medium leading-4 tracking-[0] text-[#191919]">Target vs Achievement</p>
		</div>
	)
}

export default GoalProgressChart