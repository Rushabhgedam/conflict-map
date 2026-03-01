import { Viewer, Entity, PointGraphics } from 'resium';
import { Cartesian3, Color } from 'cesium';
import { useStore } from '../store/useStore';

const getColorForType = (type: string) => {
    switch (type) {
        case 'drone': return Color.fromCssColorString('#ffcc00'); // Yellow
        case 'missile': return Color.fromCssColorString('#ff8800'); // Orange
        case 'bombardment': return Color.fromCssColorString('#ff3333'); // Red
        default: return Color.WHITE;
    }
};

export default function GlobeViewer() {
    const { incidents, setSelectedIncident } = useStore();

    return (
        <div className="absolute inset-0 z-0 bg-black">
            <Viewer
                full
                timeline={false}
                animation={false}
                baseLayerPicker={false}
                navigationHelpButton={false}
                homeButton={true}
                geocoder={true}
                sceneModePicker={false}
                infoBox={false}
                selectionIndicator={false}
            >
                {incidents.map((incident) => {
                    const color = getColorForType(incident.type);

                    return (
                        <Entity
                            key={incident.id}
                            position={Cartesian3.fromDegrees(incident.longitude, incident.latitude)}
                            name={incident.location}
                            description={`Type: ${incident.type.toUpperCase()}`}
                            onClick={() => setSelectedIncident(incident)}
                        >
                            <PointGraphics
                                pixelSize={14}
                                color={color}
                                outlineColor={Color.WHITE}
                                outlineWidth={2}
                            />
                        </Entity>
                    );
                })}
            </Viewer>
        </div>
    );
}
