const Button = ({
	type = 'button',
	onClick,
	className = '',
	icon: Icon,
	iconSize = '1.5rem',
	iconStrokeWidth = 2.5,
	children,
	...props
}) => {
	return (
		<button type={type} onClick={onClick} className={className} {...props}>
			{Icon ? <Icon size={iconSize} strokeWidth={iconStrokeWidth} /> : null}
			<span className="sidebar-button-label">{children}</span>
		</button>
	)
}

export default Button