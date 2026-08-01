// Renombra las mesas de trabajo en orden ascendente de capas en el formato: [MMDD]-[TIPO]_[ID]
// TIPO -> Tipo de contenido o relación de aspecto: "P" (Post) -> 1:1, 3:4, 4:5. "S" (Story) -> 9:16. "H" (Horizontal) -> ancho>alto.

(function () {
    if (app.documents.length === 0) return;

    var doc = app.activeDocument;

    // Obtener la fecha actual (MMDD) de forma automática sin preguntar
    var now = new Date();
    var datePrefix = ("0" + (now.getMonth() + 1)).slice(-2) + ("0" + now.getDate()).slice(-2);

    // Extrae un valor numérico de un descriptor.
    function getRectValue(desc, keyID) {
        try {
            return desc.getDouble(keyID);
        } catch (e) {
            try {
                return desc.getUnitDoubleValue(keyID);
            } catch (e2) {
                return 0;
            }
        }
    }

    // Obtiene el ancho y alto del lienzo del Artboard usando ActionManager.
    function getArtboardDimensions(layer) {
        try {
            var ref = new ActionReference();
            ref.putIdentifier(charIDToTypeID("Lyr "), layer.id);
            var desc = executeActionGet(ref);
            
            var artboardKey = stringIDToTypeID("artboard");
            if (desc.hasKey(artboardKey)) {
                var abDesc = desc.getObjectValue(artboardKey);
                var rectKey = stringIDToTypeID("artboardRect");
                if (abDesc.hasKey(rectKey)) {
                    var rectDesc = abDesc.getObjectValue(rectKey);
                    var top = getRectValue(rectDesc, stringIDToTypeID("top"));
                    var left = getRectValue(rectDesc, stringIDToTypeID("left"));
                    var bottom = getRectValue(rectDesc, stringIDToTypeID("bottom"));
                    var right = getRectValue(rectDesc, stringIDToTypeID("right"));
                    
                    var w = right - left;
                    var h = bottom - top;

                    if (w > 0 && h > 0) return { width: w, height: h };
                }
            }
        } catch (e) {}

        // Fallback DOM
        try {
            var bounds = layer.bounds;
            var wDOM = Number(bounds[2].value - bounds[0].value);
            var hDOM = Number(bounds[3].value - bounds[1].value);
            if (wDOM > 0 && hDOM > 0) return { width: wDOM, height: hDOM };
        } catch (e2) {}

        return { width: 0, height: 0 };
    }

    // Comprueba si una capa es una Mesa de Trabajo (Artboard).
    function isArtboard(layer) {
        try {
            if (layer.kind === LayerKind.ARTBOARD) return true;
        } catch (e) {}

        try {
            var ref = new ActionReference();
            ref.putIdentifier(charIDToTypeID("Lyr "), layer.id);
            var desc = executeActionGet(ref);
            return desc.hasKey(stringIDToTypeID("artboard"));
        } catch (e) {
            return false;
        }
    }

    /**
     * Determina el tipo de mesa de trabajo según sus dimensiones:
     * - "P": Post (1:1, 3:4, 4:5 u otros formatos de post)
     * - "S": Story (proporción 9:16)
     * - "H": Horizontal (ancho > alto)
     */
    function getArtboardType(layer) {
        var dims = getArtboardDimensions(layer);
        var w = dims.width;
        var h = dims.height;

        if (w <= 0 || h <= 0) return "P";
        if (w > h) return "H";

        var ratio = w / h;
        if (Math.abs(ratio - (9 / 16)) < 0.05 || ratio < 0.65) {
            return "S";
        }

        return "P";
    }

    // Obtiene las mesas de trabajo en orden de abajo hacia arriba
    function getArtboardsBottomToTop(layersContainer) {
        var result = [];
        for (var i = layersContainer.length - 1; i >= 0; i--) {
            var layer = layersContainer[i];
            if (isArtboard(layer)) {
                result.push(layer);
            } else if (layer.typename === "LayerSet" && layer.layers && layer.layers.length > 0) {
                var subArtboards = getArtboardsBottomToTop(layer.layers);
                for (var j = 0; j < subArtboards.length; j++) {
                    result.push(subArtboards[j]);
                }
            }
        }
        return result;
    }

    var artboards = getArtboardsBottomToTop(doc.layers);
    if (artboards.length === 0) return;

    // Contadores independientes por tipo de formato
    var typeCounters = { P: 0, S: 0, H: 0 };

    for (var k = 0; k < artboards.length; k++) {
        var ab = artboards[k];
        var type = getArtboardType(ab);
        typeCounters[type]++;
        ab.name = datePrefix + "-" + type + "_" + typeCounters[type];
    }
})();
// shared with love - github.com/ciroleguia - linktr.ee/cirol