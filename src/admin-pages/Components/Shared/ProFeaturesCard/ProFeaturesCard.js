 
const ProFeaturesCard = ( { adminUrl, style = {} } ) => {
	const pricingUrl = `${ adminUrl || '' }admin.php?page=bplvf-dashboard#/pricing`;
	return (
		<div className="vfd-pro-features-card" style={ style }>
			<div className="vfd-pro-badge-tilted">PRO</div>
			<h3>Unlock Pro features</h3>
			<ul className="vfd-pro-features-list">
				{ /* Screen Recording & Capture */ }
				<li>
					<span className="vfd-pro-feature-icon">
						<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={ 2 } strokeLinecap="round" strokeLinejoin="round">
							<path d="M23 7l-7 5 7 5V7z" />
							<rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
						</svg>
					</span>
					<span className="vfd-pro-feature-text">Screen Recording & Capture</span>
				</li>
			</ul>
			<a
				className="vfd-pro-upgrade-btn"
				href={ pricingUrl }
				style={ { display: 'block', textDecoration: 'none', boxSizing: 'border-box' } }
			>
				Get Pro
			</a>
		</div>
	);
};

export default ProFeaturesCard;
