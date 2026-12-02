/*
 * UMD/AMD wrapper for ECharts dataTool (gexf parser)
 * Adapted from examples/extension/dataTool/gexf.js
 */
(function (root, factory) {
    if (typeof define === 'function' && define.amd) {
        define(['exports', 'echarts'], factory);
    } else if (typeof exports === 'object' && typeof exports.nodeName !== 'string') {
        factory(exports, require('echarts'));
    } else {
        factory((root.dataTool = {}), root.echarts);
    }
}(this, function (exports, echarts) {

    function map(arr, cb) {
        var res = [];
        for (var i = 0; i < arr.length; i++) {
            res.push(cb(arr[i], i, arr));
        }
        return res;
    }

    function getAttr(el, attrName) {
        return el.getAttribute(attrName);
    }

    function getChildByTagName(parent, tagName) {
        var node = parent.firstChild;
        while (node) {
            if (node.nodeType !== 1 || node.nodeName.toLowerCase() !== tagName.toLowerCase()) {
                node = node.nextSibling;
            } else {
                return node;
            }
        }
        return null;
    }

    function getChildrenByTagName(parent, tagName) {
        var node = parent.firstChild;
        var children = [];
        while (node) {
            if (node.nodeName.toLowerCase() === tagName.toLowerCase()) {
                children.push(node);
            }
            node = node.nextSibling;
        }
        return children;
    }

    function parseAttributes(parent) {
        return parent ? map(getChildrenByTagName(parent, 'attribute'), function (attribDom) {
            return {
                id: getAttr(attribDom, 'id'),
                title: getAttr(attribDom, 'title'),
                type: getAttr(attribDom, 'type')
            };
        }) : [];
    }

    function parseNodes(parent, attributesMap) {
        return parent ? map(getChildrenByTagName(parent, 'node'), function (nodeDom) {
            var id = getAttr(nodeDom, 'id');
            var label = getAttr(nodeDom, 'label');
            var node = {
                id: id,
                name: label,
                itemStyle: {
                    normal: {}
                }
            };
            var vizSizeDom = getChildByTagName(nodeDom, 'viz:size');
            var vizPosDom = getChildByTagName(nodeDom, 'viz:position');
            var vizColorDom = getChildByTagName(nodeDom, 'viz:color');
            var attvaluesDom = getChildByTagName(nodeDom, 'attvalues');

            if (vizSizeDom) {
                node.symbolSize = parseFloat(getAttr(vizSizeDom, 'value'));
            }
            if (vizPosDom) {
                node.x = parseFloat(getAttr(vizPosDom, 'x'));
                node.y = parseFloat(getAttr(vizPosDom, 'y'));
            }
            if (vizColorDom) {
                node.itemStyle.normal.color = 'rgb(' + [
                    getAttr(vizColorDom, 'r') | 0,
                    getAttr(vizColorDom, 'g') | 0,
                    getAttr(vizColorDom, 'b') | 0
                ].join(',') + ')';
            }

            if (attvaluesDom) {
                var attvalueDomList = getChildrenByTagName(attvaluesDom, 'attvalue');
                node.attributes = {};
                for (var j = 0; j < attvalueDomList.length; j++) {
                    var attvalueDom = attvalueDomList[j];
                    var attId = getAttr(attvalueDom, 'for');
                    var attValue = getAttr(attvalueDom, 'value');
                    var attribute = attributesMap[attId];

                    if (attribute) {
                        switch (attribute.type) {
                            case 'integer':
                            case 'long':
                                attValue = parseInt(attValue, 10);
                                break;
                            case 'float':
                            case 'double':
                                attValue = parseFloat(attValue);
                                break;
                            case 'boolean':
                                attValue = attValue.toLowerCase() === 'true';
                                break;
                            default:
                        }
                        node.attributes[attId] = attValue;
                    }
                }
            }

            return node;
        }) : [];
    }

    function parseEdges(parent) {
        return parent ? map(getChildrenByTagName(parent, 'edge'), function (edgeDom) {
            var id = getAttr(edgeDom, 'id');
            var label = getAttr(edgeDom, 'label');
            var sourceId = getAttr(edgeDom, 'source');
            var targetId = getAttr(edgeDom, 'target');
            var edge = {
                id: id,
                name: label,
                source: sourceId,
                target: targetId,
                lineStyle: {
                    normal: {}
                }
            };
            var lineStyle = edge.lineStyle.normal;
            var vizThicknessDom = getChildByTagName(edgeDom, 'viz:thickness');
            var vizColorDom = getChildByTagName(edgeDom, 'viz:color');

            if (vizThicknessDom) {
                lineStyle.width = parseFloat(vizThicknessDom.getAttribute('value'));
            }
            if (vizColorDom) {
                lineStyle.color = 'rgb(' + [
                    getAttr(vizColorDom, 'r') | 0,
                    getAttr(vizColorDom, 'g') | 0,
                    getAttr(vizColorDom, 'b') | 0
                ].join(',') + ')';
            }

            return edge;
        }) : [];
    }

    function parse(xml) {
        var doc;
        if (typeof xml === 'string') {
            var parser = new DOMParser();
            doc = parser.parseFromString(xml, 'text/xml');
        } else {
            doc = xml;
        }

        if (!doc || doc.getElementsByTagName('parsererror').length) {
            return null;
        }

        var gexfRoot = getChildByTagName(doc, 'gexf');
        if (!gexfRoot) {
            return null;
        }

        var graphRoot = getChildByTagName(gexfRoot, 'graph');
        var attributes = parseAttributes(getChildByTagName(graphRoot, 'attributes'));
        var attributesMap = {};
        for (var i = 0; i < attributes.length; i++) {
            attributesMap[attributes[i].id] = attributes[i];
        }

        return {
            nodes: parseNodes(getChildByTagName(graphRoot, 'nodes'), attributesMap),
            links: parseEdges(getChildByTagName(graphRoot, 'edges'))
        };
    }

    var gexf = { parse: parse };
    exports.version = '1.0.0';
    exports.gexf = gexf;

    if (echarts && echarts.dataTool) {
        echarts.dataTool.version = exports.version;
        echarts.dataTool.gexf = gexf;
    }
}));
