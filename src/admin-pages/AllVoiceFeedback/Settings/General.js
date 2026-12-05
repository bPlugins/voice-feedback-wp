import React, { useState } from 'react';

import _get from 'lodash/get';
import Text from '../../Fields/Text/Text';

const VoiceFeedbackSettings = ( {
	formData,
	onFormDataUpdate,  
} ) => {
	const [ activeSettings, setActiveSettings ] = useState( 'settings' );

	const setSettings = ( setting ) => {
		setActiveSettings( setting );
	};

	const settingsTabs = [
		{
			label: 'Settings',
			value: 'settings',
		},
		{
			label: 'Audio Recording Settings',
			value: 'audioSettings',
		},
	];

	return (
		<>
			<div className="settings">
				<div className="vfd-sidebar-nav">
					{ settingsTabs.map( ( tab ) => (
						<button
							key={ tab.value }
							onClick={ () => setSettings( tab.value ) }
							className={ `nav-button ${
								activeSettings === tab.value ? 'active' : ''
							}` }
						>
							{ /* <div className="nav-icon">{tab.icon}</div> */ }
							<span className="nav-text">{ tab.label }</span>
						</button>
					) ) }
				</div>

				<div className="vfd-main-settings"> 
					{ activeSettings === 'audioSettings' && (
						<>  
							<Text
								value={ _get(
									formData,
									'settings.voiceFeedback.startRecordingText'
								) }
								onChange={ ( val ) =>
									onFormDataUpdate(
										'settings.voiceFeedback.startRecordingText',
										val
									)
								}
								title="Start Recording Button Text"
							/>
						</>
					) } 
				</div>
			</div>
		</>
	);
};

export default VoiceFeedbackSettings;
