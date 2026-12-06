/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-mixed-operators, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars, default-case, jsdoc/require-param*/
import $protobuf from "protobufjs/minimal.js";

const $Reader = $protobuf.Reader, $util = $protobuf.util;
const $Object = $util.global.Object, $undefined = $util.global.undefined, $Error = $util.global.Error, $RangeError = $util.global.RangeError;

const $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

export const transit_realtime = $root.transit_realtime = (() => {

    const transit_realtime = {};

    transit_realtime.FeedMessage = (function() {

        const FeedMessage = function (p) {
            this.entity = [];
            if (p)
                for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                    if (p[ks[i]] != null && ks[i] !== "__proto__")
                        this[ks[i]] = p[ks[i]];
        };

        FeedMessage.prototype.header = null;
        FeedMessage.prototype.entity = $util.emptyArray;

        FeedMessage.decode = function (r, l, z, q, g) {
            if (!(r instanceof $Reader))
                r = $Reader.create(r);
            if (q === $undefined)
                q = 0;
            if (q > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var c, m;
            if (l === $undefined)
                c = r.len;
            else {
                c = r.pos + l;
                if (c > r.len)
                    throw $RangeError("index out of range");
                l = r.len;
                r.len = c;
            }
            m = g || new $root.transit_realtime.FeedMessage();
            while (r.pos < c) {
                var s = r.pos;
                var t = r.tag();
                if (t === z) {
                    z = $undefined;
                    break;
                }
                var u = t & 7;
                switch (t >>>= 3) {
                case 1: {
                        if (u !== 2)
                            break;
                        m.header = $root.transit_realtime.FeedHeader.decode(r, r.size(), $undefined, q + 1, m.header);
                        continue;
                    }
                case 2: {
                        if (u !== 2)
                            break;
                        if (!(m.entity && m.entity.length))
                            m.entity = [];
                        m.entity.push($root.transit_realtime.FeedEntity.decode(r, r.size(), $undefined, q + 1));
                        continue;
                    }
                }
                r.skipType(u, q, t);
                if (!r.discardUnknown) {
                    $util.makeProp(m, "$unknowns", false);
                    (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                }
            }
            if (l !== $undefined) {
                if (r.pos !== c)
                    throw $RangeError("index out of range");
                r.len = l;
            }
            if (z !== $undefined)
                throw $Error("missing end group");
            if (!$Object.hasOwnProperty.call(m, "header"))
                throw $util.ProtocolError("missing required 'header'", { instance: m });
            return m;
        };

        return FeedMessage;
    })();

    transit_realtime.FeedHeader = (function() {

        const FeedHeader = function (p) {
            if (p)
                for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                    if (p[ks[i]] != null && ks[i] !== "__proto__")
                        this[ks[i]] = p[ks[i]];
        };

        FeedHeader.prototype.gtfsRealtimeVersion = "";
        FeedHeader.prototype.incrementality = 0;
        FeedHeader.prototype.timestamp = $util.Long ? $util.Long.fromBits(0,0,true) : 0;
        FeedHeader.prototype.feedVersion = "";
        FeedHeader.prototype[".nyctFeedHeader"] = null;

        FeedHeader.decode = function (r, l, z, q, g) {
            if (!(r instanceof $Reader))
                r = $Reader.create(r);
            if (q === $undefined)
                q = 0;
            if (q > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var c, m, v;
            if (l === $undefined)
                c = r.len;
            else {
                c = r.pos + l;
                if (c > r.len)
                    throw $RangeError("index out of range");
                l = r.len;
                r.len = c;
            }
            m = g || new $root.transit_realtime.FeedHeader();
            while (r.pos < c) {
                var s = r.pos;
                var t = r.tag();
                if (t === z) {
                    z = $undefined;
                    break;
                }
                var u = t & 7;
                switch (t >>>= 3) {
                case 1: {
                        if (u !== 2)
                            break;
                        m.gtfsRealtimeVersion = r.string();
                        continue;
                    }
                case 2: {
                        if (u !== 0)
                            break;
                        v = r.int32();
                        if ($root.transit_realtime.FeedHeader.Incrementality[v] !== $undefined) {
                            m.incrementality = v;
                        } else if (!r.discardUnknown) {
                            $util.makeProp(m, "$unknowns", false);
                            (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                        }
                        continue;
                    }
                case 3: {
                        if (u !== 0)
                            break;
                        m.timestamp = r.uint64();
                        continue;
                    }
                case 4: {
                        if (u !== 2)
                            break;
                        m.feedVersion = r.string();
                        continue;
                    }
                case 1001: {
                        if (u !== 2)
                            break;
                        m[".nyctFeedHeader"] = $root.NyctFeedHeader.decode(r, r.size(), $undefined, q + 1, m[".nyctFeedHeader"]);
                        continue;
                    }
                }
                r.skipType(u, q, t);
                if (!r.discardUnknown) {
                    $util.makeProp(m, "$unknowns", false);
                    (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                }
            }
            if (l !== $undefined) {
                if (r.pos !== c)
                    throw $RangeError("index out of range");
                r.len = l;
            }
            if (z !== $undefined)
                throw $Error("missing end group");
            if (!$Object.hasOwnProperty.call(m, "gtfsRealtimeVersion"))
                throw $util.ProtocolError("missing required 'gtfsRealtimeVersion'", { instance: m });
            return m;
        };

        FeedHeader.Incrementality = (function() {
            const valuesById = $Object.create(null), values = $Object.create(valuesById);
            values[valuesById[0] = "FULL_DATASET"] = 0;
            values[valuesById[1] = "DIFFERENTIAL"] = 1;
            return values;
        })();

        return FeedHeader;
    })();

    transit_realtime.FeedEntity = (function() {

        const FeedEntity = function (p) {
            if (p)
                for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                    if (p[ks[i]] != null && ks[i] !== "__proto__")
                        this[ks[i]] = p[ks[i]];
        };

        FeedEntity.prototype.id = "";
        FeedEntity.prototype.isDeleted = false;
        FeedEntity.prototype.tripUpdate = null;
        FeedEntity.prototype.vehicle = null;
        FeedEntity.prototype.alert = null;
        FeedEntity.prototype.shape = null;
        FeedEntity.prototype.stop = null;
        FeedEntity.prototype.tripModifications = null;

        FeedEntity.decode = function (r, l, z, q, g) {
            if (!(r instanceof $Reader))
                r = $Reader.create(r);
            if (q === $undefined)
                q = 0;
            if (q > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var c, m;
            if (l === $undefined)
                c = r.len;
            else {
                c = r.pos + l;
                if (c > r.len)
                    throw $RangeError("index out of range");
                l = r.len;
                r.len = c;
            }
            m = g || new $root.transit_realtime.FeedEntity();
            while (r.pos < c) {
                var s = r.pos;
                var t = r.tag();
                if (t === z) {
                    z = $undefined;
                    break;
                }
                var u = t & 7;
                switch (t >>>= 3) {
                case 1: {
                        if (u !== 2)
                            break;
                        m.id = r.string();
                        continue;
                    }
                case 2: {
                        if (u !== 0)
                            break;
                        m.isDeleted = r.bool();
                        continue;
                    }
                case 3: {
                        if (u !== 2)
                            break;
                        m.tripUpdate = $root.transit_realtime.TripUpdate.decode(r, r.size(), $undefined, q + 1, m.tripUpdate);
                        continue;
                    }
                case 4: {
                        if (u !== 2)
                            break;
                        m.vehicle = $root.transit_realtime.VehiclePosition.decode(r, r.size(), $undefined, q + 1, m.vehicle);
                        continue;
                    }
                case 5: {
                        if (u !== 2)
                            break;
                        m.alert = $root.transit_realtime.Alert.decode(r, r.size(), $undefined, q + 1, m.alert);
                        continue;
                    }
                case 6: {
                        if (u !== 2)
                            break;
                        m.shape = $root.transit_realtime.Shape.decode(r, r.size(), $undefined, q + 1, m.shape);
                        continue;
                    }
                case 7: {
                        if (u !== 2)
                            break;
                        m.stop = $root.transit_realtime.Stop.decode(r, r.size(), $undefined, q + 1, m.stop);
                        continue;
                    }
                case 8: {
                        if (u !== 2)
                            break;
                        m.tripModifications = $root.transit_realtime.TripModifications.decode(r, r.size(), $undefined, q + 1, m.tripModifications);
                        continue;
                    }
                }
                r.skipType(u, q, t);
                if (!r.discardUnknown) {
                    $util.makeProp(m, "$unknowns", false);
                    (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                }
            }
            if (l !== $undefined) {
                if (r.pos !== c)
                    throw $RangeError("index out of range");
                r.len = l;
            }
            if (z !== $undefined)
                throw $Error("missing end group");
            if (!$Object.hasOwnProperty.call(m, "id"))
                throw $util.ProtocolError("missing required 'id'", { instance: m });
            return m;
        };

        return FeedEntity;
    })();

    transit_realtime.TripUpdate = (function() {

        const TripUpdate = function (p) {
            this.stopTimeUpdate = [];
            if (p)
                for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                    if (p[ks[i]] != null && ks[i] !== "__proto__")
                        this[ks[i]] = p[ks[i]];
        };

        TripUpdate.prototype.trip = null;
        TripUpdate.prototype.vehicle = null;
        TripUpdate.prototype.stopTimeUpdate = $util.emptyArray;
        TripUpdate.prototype.timestamp = $util.Long ? $util.Long.fromBits(0,0,true) : 0;
        TripUpdate.prototype.delay = 0;
        TripUpdate.prototype.tripProperties = null;

        TripUpdate.decode = function (r, l, z, q, g) {
            if (!(r instanceof $Reader))
                r = $Reader.create(r);
            if (q === $undefined)
                q = 0;
            if (q > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var c, m;
            if (l === $undefined)
                c = r.len;
            else {
                c = r.pos + l;
                if (c > r.len)
                    throw $RangeError("index out of range");
                l = r.len;
                r.len = c;
            }
            m = g || new $root.transit_realtime.TripUpdate();
            while (r.pos < c) {
                var s = r.pos;
                var t = r.tag();
                if (t === z) {
                    z = $undefined;
                    break;
                }
                var u = t & 7;
                switch (t >>>= 3) {
                case 1: {
                        if (u !== 2)
                            break;
                        m.trip = $root.transit_realtime.TripDescriptor.decode(r, r.size(), $undefined, q + 1, m.trip);
                        continue;
                    }
                case 3: {
                        if (u !== 2)
                            break;
                        m.vehicle = $root.transit_realtime.VehicleDescriptor.decode(r, r.size(), $undefined, q + 1, m.vehicle);
                        continue;
                    }
                case 2: {
                        if (u !== 2)
                            break;
                        if (!(m.stopTimeUpdate && m.stopTimeUpdate.length))
                            m.stopTimeUpdate = [];
                        m.stopTimeUpdate.push($root.transit_realtime.TripUpdate.StopTimeUpdate.decode(r, r.size(), $undefined, q + 1));
                        continue;
                    }
                case 4: {
                        if (u !== 0)
                            break;
                        m.timestamp = r.uint64();
                        continue;
                    }
                case 5: {
                        if (u !== 0)
                            break;
                        m.delay = r.int32();
                        continue;
                    }
                case 6: {
                        if (u !== 2)
                            break;
                        m.tripProperties = $root.transit_realtime.TripUpdate.TripProperties.decode(r, r.size(), $undefined, q + 1, m.tripProperties);
                        continue;
                    }
                }
                r.skipType(u, q, t);
                if (!r.discardUnknown) {
                    $util.makeProp(m, "$unknowns", false);
                    (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                }
            }
            if (l !== $undefined) {
                if (r.pos !== c)
                    throw $RangeError("index out of range");
                r.len = l;
            }
            if (z !== $undefined)
                throw $Error("missing end group");
            if (!$Object.hasOwnProperty.call(m, "trip"))
                throw $util.ProtocolError("missing required 'trip'", { instance: m });
            return m;
        };

        TripUpdate.StopTimeEvent = (function() {

            const StopTimeEvent = function (p) {
                if (p)
                    for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                        if (p[ks[i]] != null && ks[i] !== "__proto__")
                            this[ks[i]] = p[ks[i]];
            };

            StopTimeEvent.prototype.delay = 0;
            StopTimeEvent.prototype.time = $util.Long ? $util.Long.fromBits(0,0,false) : 0;
            StopTimeEvent.prototype.uncertainty = 0;
            StopTimeEvent.prototype.scheduledTime = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

            StopTimeEvent.decode = function (r, l, z, q, g) {
                if (!(r instanceof $Reader))
                    r = $Reader.create(r);
                if (q === $undefined)
                    q = 0;
                if (q > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                var c, m;
                if (l === $undefined)
                    c = r.len;
                else {
                    c = r.pos + l;
                    if (c > r.len)
                        throw $RangeError("index out of range");
                    l = r.len;
                    r.len = c;
                }
                m = g || new $root.transit_realtime.TripUpdate.StopTimeEvent();
                while (r.pos < c) {
                    var s = r.pos;
                    var t = r.tag();
                    if (t === z) {
                        z = $undefined;
                        break;
                    }
                    var u = t & 7;
                    switch (t >>>= 3) {
                    case 1: {
                            if (u !== 0)
                                break;
                            m.delay = r.int32();
                            continue;
                        }
                    case 2: {
                            if (u !== 0)
                                break;
                            m.time = r.int64();
                            continue;
                        }
                    case 3: {
                            if (u !== 0)
                                break;
                            m.uncertainty = r.int32();
                            continue;
                        }
                    case 4: {
                            if (u !== 0)
                                break;
                            m.scheduledTime = r.int64();
                            continue;
                        }
                    }
                    r.skipType(u, q, t);
                    if (!r.discardUnknown) {
                        $util.makeProp(m, "$unknowns", false);
                        (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                    }
                }
                if (l !== $undefined) {
                    if (r.pos !== c)
                        throw $RangeError("index out of range");
                    r.len = l;
                }
                if (z !== $undefined)
                    throw $Error("missing end group");
                return m;
            };

            return StopTimeEvent;
        })();

        TripUpdate.StopTimeUpdate = (function() {

            const StopTimeUpdate = function (p) {
                if (p)
                    for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                        if (p[ks[i]] != null && ks[i] !== "__proto__")
                            this[ks[i]] = p[ks[i]];
            };

            StopTimeUpdate.prototype.stopSequence = 0;
            StopTimeUpdate.prototype.stopId = "";
            StopTimeUpdate.prototype.arrival = null;
            StopTimeUpdate.prototype.departure = null;
            StopTimeUpdate.prototype.departureOccupancyStatus = 0;
            StopTimeUpdate.prototype.scheduleRelationship = 0;
            StopTimeUpdate.prototype.stopTimeProperties = null;
            StopTimeUpdate.prototype[".nyctStopTimeUpdate"] = null;

            StopTimeUpdate.decode = function (r, l, z, q, g) {
                if (!(r instanceof $Reader))
                    r = $Reader.create(r);
                if (q === $undefined)
                    q = 0;
                if (q > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                var c, m, v;
                if (l === $undefined)
                    c = r.len;
                else {
                    c = r.pos + l;
                    if (c > r.len)
                        throw $RangeError("index out of range");
                    l = r.len;
                    r.len = c;
                }
                m = g || new $root.transit_realtime.TripUpdate.StopTimeUpdate();
                while (r.pos < c) {
                    var s = r.pos;
                    var t = r.tag();
                    if (t === z) {
                        z = $undefined;
                        break;
                    }
                    var u = t & 7;
                    switch (t >>>= 3) {
                    case 1: {
                            if (u !== 0)
                                break;
                            m.stopSequence = r.uint32();
                            continue;
                        }
                    case 4: {
                            if (u !== 2)
                                break;
                            m.stopId = r.string();
                            continue;
                        }
                    case 2: {
                            if (u !== 2)
                                break;
                            m.arrival = $root.transit_realtime.TripUpdate.StopTimeEvent.decode(r, r.size(), $undefined, q + 1, m.arrival);
                            continue;
                        }
                    case 3: {
                            if (u !== 2)
                                break;
                            m.departure = $root.transit_realtime.TripUpdate.StopTimeEvent.decode(r, r.size(), $undefined, q + 1, m.departure);
                            continue;
                        }
                    case 7: {
                            if (u !== 0)
                                break;
                            v = r.int32();
                            if ($root.transit_realtime.VehiclePosition.OccupancyStatus[v] !== $undefined) {
                                m.departureOccupancyStatus = v;
                            } else if (!r.discardUnknown) {
                                $util.makeProp(m, "$unknowns", false);
                                (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                            }
                            continue;
                        }
                    case 5: {
                            if (u !== 0)
                                break;
                            v = r.int32();
                            if ($root.transit_realtime.TripUpdate.StopTimeUpdate.ScheduleRelationship[v] !== $undefined) {
                                m.scheduleRelationship = v;
                            } else if (!r.discardUnknown) {
                                $util.makeProp(m, "$unknowns", false);
                                (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                            }
                            continue;
                        }
                    case 6: {
                            if (u !== 2)
                                break;
                            m.stopTimeProperties = $root.transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties.decode(r, r.size(), $undefined, q + 1, m.stopTimeProperties);
                            continue;
                        }
                    case 1001: {
                            if (u !== 2)
                                break;
                            m[".nyctStopTimeUpdate"] = $root.NyctStopTimeUpdate.decode(r, r.size(), $undefined, q + 1, m[".nyctStopTimeUpdate"]);
                            continue;
                        }
                    }
                    r.skipType(u, q, t);
                    if (!r.discardUnknown) {
                        $util.makeProp(m, "$unknowns", false);
                        (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                    }
                }
                if (l !== $undefined) {
                    if (r.pos !== c)
                        throw $RangeError("index out of range");
                    r.len = l;
                }
                if (z !== $undefined)
                    throw $Error("missing end group");
                return m;
            };

            StopTimeUpdate.ScheduleRelationship = (function() {
                const valuesById = $Object.create(null), values = $Object.create(valuesById);
                values[valuesById[0] = "SCHEDULED"] = 0;
                values[valuesById[1] = "SKIPPED"] = 1;
                values[valuesById[2] = "NO_DATA"] = 2;
                values[valuesById[3] = "UNSCHEDULED"] = 3;
                return values;
            })();

            StopTimeUpdate.StopTimeProperties = (function() {

                const StopTimeProperties = function (p) {
                    if (p)
                        for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                            if (p[ks[i]] != null && ks[i] !== "__proto__")
                                this[ks[i]] = p[ks[i]];
                };

                StopTimeProperties.prototype.assignedStopId = "";
                StopTimeProperties.prototype.stopHeadsign = "";
                StopTimeProperties.prototype.pickupType = 0;
                StopTimeProperties.prototype.dropOffType = 0;

                StopTimeProperties.decode = function (r, l, z, q, g) {
                    if (!(r instanceof $Reader))
                        r = $Reader.create(r);
                    if (q === $undefined)
                        q = 0;
                    if (q > $Reader.recursionLimit)
                        throw $Error("max depth exceeded");
                    var c, m, v;
                    if (l === $undefined)
                        c = r.len;
                    else {
                        c = r.pos + l;
                        if (c > r.len)
                            throw $RangeError("index out of range");
                        l = r.len;
                        r.len = c;
                    }
                    m = g || new $root.transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties();
                    while (r.pos < c) {
                        var s = r.pos;
                        var t = r.tag();
                        if (t === z) {
                            z = $undefined;
                            break;
                        }
                        var u = t & 7;
                        switch (t >>>= 3) {
                        case 1: {
                                if (u !== 2)
                                    break;
                                m.assignedStopId = r.string();
                                continue;
                            }
                        case 2: {
                                if (u !== 2)
                                    break;
                                m.stopHeadsign = r.string();
                                continue;
                            }
                        case 3: {
                                if (u !== 0)
                                    break;
                                v = r.int32();
                                if ($root.transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties.DropOffPickupType[v] !== $undefined) {
                                    m.pickupType = v;
                                } else if (!r.discardUnknown) {
                                    $util.makeProp(m, "$unknowns", false);
                                    (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                                }
                                continue;
                            }
                        case 4: {
                                if (u !== 0)
                                    break;
                                v = r.int32();
                                if ($root.transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties.DropOffPickupType[v] !== $undefined) {
                                    m.dropOffType = v;
                                } else if (!r.discardUnknown) {
                                    $util.makeProp(m, "$unknowns", false);
                                    (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                                }
                                continue;
                            }
                        }
                        r.skipType(u, q, t);
                        if (!r.discardUnknown) {
                            $util.makeProp(m, "$unknowns", false);
                            (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                        }
                    }
                    if (l !== $undefined) {
                        if (r.pos !== c)
                            throw $RangeError("index out of range");
                        r.len = l;
                    }
                    if (z !== $undefined)
                        throw $Error("missing end group");
                    return m;
                };

                StopTimeProperties.DropOffPickupType = (function() {
                    const valuesById = $Object.create(null), values = $Object.create(valuesById);
                    values[valuesById[0] = "REGULAR"] = 0;
                    values[valuesById[1] = "NONE"] = 1;
                    values[valuesById[2] = "PHONE_AGENCY"] = 2;
                    values[valuesById[3] = "COORDINATE_WITH_DRIVER"] = 3;
                    return values;
                })();

                return StopTimeProperties;
            })();

            return StopTimeUpdate;
        })();

        TripUpdate.TripProperties = (function() {

            const TripProperties = function (p) {
                if (p)
                    for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                        if (p[ks[i]] != null && ks[i] !== "__proto__")
                            this[ks[i]] = p[ks[i]];
            };

            TripProperties.prototype.tripId = "";
            TripProperties.prototype.startDate = "";
            TripProperties.prototype.startTime = "";
            TripProperties.prototype.shapeId = "";
            TripProperties.prototype.tripHeadsign = "";
            TripProperties.prototype.tripShortName = "";

            TripProperties.decode = function (r, l, z, q, g) {
                if (!(r instanceof $Reader))
                    r = $Reader.create(r);
                if (q === $undefined)
                    q = 0;
                if (q > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                var c, m;
                if (l === $undefined)
                    c = r.len;
                else {
                    c = r.pos + l;
                    if (c > r.len)
                        throw $RangeError("index out of range");
                    l = r.len;
                    r.len = c;
                }
                m = g || new $root.transit_realtime.TripUpdate.TripProperties();
                while (r.pos < c) {
                    var s = r.pos;
                    var t = r.tag();
                    if (t === z) {
                        z = $undefined;
                        break;
                    }
                    var u = t & 7;
                    switch (t >>>= 3) {
                    case 1: {
                            if (u !== 2)
                                break;
                            m.tripId = r.string();
                            continue;
                        }
                    case 2: {
                            if (u !== 2)
                                break;
                            m.startDate = r.string();
                            continue;
                        }
                    case 3: {
                            if (u !== 2)
                                break;
                            m.startTime = r.string();
                            continue;
                        }
                    case 4: {
                            if (u !== 2)
                                break;
                            m.shapeId = r.string();
                            continue;
                        }
                    case 5: {
                            if (u !== 2)
                                break;
                            m.tripHeadsign = r.string();
                            continue;
                        }
                    case 6: {
                            if (u !== 2)
                                break;
                            m.tripShortName = r.string();
                            continue;
                        }
                    }
                    r.skipType(u, q, t);
                    if (!r.discardUnknown) {
                        $util.makeProp(m, "$unknowns", false);
                        (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                    }
                }
                if (l !== $undefined) {
                    if (r.pos !== c)
                        throw $RangeError("index out of range");
                    r.len = l;
                }
                if (z !== $undefined)
                    throw $Error("missing end group");
                return m;
            };

            return TripProperties;
        })();

        return TripUpdate;
    })();

    transit_realtime.VehiclePosition = (function() {

        const VehiclePosition = function (p) {
            this.multiCarriageDetails = [];
            if (p)
                for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                    if (p[ks[i]] != null && ks[i] !== "__proto__")
                        this[ks[i]] = p[ks[i]];
        };

        VehiclePosition.prototype.trip = null;
        VehiclePosition.prototype.vehicle = null;
        VehiclePosition.prototype.position = null;
        VehiclePosition.prototype.currentStopSequence = 0;
        VehiclePosition.prototype.stopId = "";
        VehiclePosition.prototype.currentStatus = 2;
        VehiclePosition.prototype.timestamp = $util.Long ? $util.Long.fromBits(0,0,true) : 0;
        VehiclePosition.prototype.congestionLevel = 0;
        VehiclePosition.prototype.occupancyStatus = 0;
        VehiclePosition.prototype.occupancyPercentage = 0;
        VehiclePosition.prototype.multiCarriageDetails = $util.emptyArray;

        VehiclePosition.decode = function (r, l, z, q, g) {
            if (!(r instanceof $Reader))
                r = $Reader.create(r);
            if (q === $undefined)
                q = 0;
            if (q > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var c, m, v;
            if (l === $undefined)
                c = r.len;
            else {
                c = r.pos + l;
                if (c > r.len)
                    throw $RangeError("index out of range");
                l = r.len;
                r.len = c;
            }
            m = g || new $root.transit_realtime.VehiclePosition();
            while (r.pos < c) {
                var s = r.pos;
                var t = r.tag();
                if (t === z) {
                    z = $undefined;
                    break;
                }
                var u = t & 7;
                switch (t >>>= 3) {
                case 1: {
                        if (u !== 2)
                            break;
                        m.trip = $root.transit_realtime.TripDescriptor.decode(r, r.size(), $undefined, q + 1, m.trip);
                        continue;
                    }
                case 8: {
                        if (u !== 2)
                            break;
                        m.vehicle = $root.transit_realtime.VehicleDescriptor.decode(r, r.size(), $undefined, q + 1, m.vehicle);
                        continue;
                    }
                case 2: {
                        if (u !== 2)
                            break;
                        m.position = $root.transit_realtime.Position.decode(r, r.size(), $undefined, q + 1, m.position);
                        continue;
                    }
                case 3: {
                        if (u !== 0)
                            break;
                        m.currentStopSequence = r.uint32();
                        continue;
                    }
                case 7: {
                        if (u !== 2)
                            break;
                        m.stopId = r.string();
                        continue;
                    }
                case 4: {
                        if (u !== 0)
                            break;
                        v = r.int32();
                        if ($root.transit_realtime.VehiclePosition.VehicleStopStatus[v] !== $undefined) {
                            m.currentStatus = v;
                        } else if (!r.discardUnknown) {
                            $util.makeProp(m, "$unknowns", false);
                            (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                        }
                        continue;
                    }
                case 5: {
                        if (u !== 0)
                            break;
                        m.timestamp = r.uint64();
                        continue;
                    }
                case 6: {
                        if (u !== 0)
                            break;
                        v = r.int32();
                        if ($root.transit_realtime.VehiclePosition.CongestionLevel[v] !== $undefined) {
                            m.congestionLevel = v;
                        } else if (!r.discardUnknown) {
                            $util.makeProp(m, "$unknowns", false);
                            (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                        }
                        continue;
                    }
                case 9: {
                        if (u !== 0)
                            break;
                        v = r.int32();
                        if ($root.transit_realtime.VehiclePosition.OccupancyStatus[v] !== $undefined) {
                            m.occupancyStatus = v;
                        } else if (!r.discardUnknown) {
                            $util.makeProp(m, "$unknowns", false);
                            (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                        }
                        continue;
                    }
                case 10: {
                        if (u !== 0)
                            break;
                        m.occupancyPercentage = r.uint32();
                        continue;
                    }
                case 11: {
                        if (u !== 2)
                            break;
                        if (!(m.multiCarriageDetails && m.multiCarriageDetails.length))
                            m.multiCarriageDetails = [];
                        m.multiCarriageDetails.push($root.transit_realtime.VehiclePosition.CarriageDetails.decode(r, r.size(), $undefined, q + 1));
                        continue;
                    }
                }
                r.skipType(u, q, t);
                if (!r.discardUnknown) {
                    $util.makeProp(m, "$unknowns", false);
                    (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                }
            }
            if (l !== $undefined) {
                if (r.pos !== c)
                    throw $RangeError("index out of range");
                r.len = l;
            }
            if (z !== $undefined)
                throw $Error("missing end group");
            return m;
        };

        VehiclePosition.VehicleStopStatus = (function() {
            const valuesById = $Object.create(null), values = $Object.create(valuesById);
            values[valuesById[0] = "INCOMING_AT"] = 0;
            values[valuesById[1] = "STOPPED_AT"] = 1;
            values[valuesById[2] = "IN_TRANSIT_TO"] = 2;
            return values;
        })();

        VehiclePosition.CongestionLevel = (function() {
            const valuesById = $Object.create(null), values = $Object.create(valuesById);
            values[valuesById[0] = "UNKNOWN_CONGESTION_LEVEL"] = 0;
            values[valuesById[1] = "RUNNING_SMOOTHLY"] = 1;
            values[valuesById[2] = "STOP_AND_GO"] = 2;
            values[valuesById[3] = "CONGESTION"] = 3;
            values[valuesById[4] = "SEVERE_CONGESTION"] = 4;
            return values;
        })();

        VehiclePosition.OccupancyStatus = (function() {
            const valuesById = $Object.create(null), values = $Object.create(valuesById);
            values[valuesById[0] = "EMPTY"] = 0;
            values[valuesById[1] = "MANY_SEATS_AVAILABLE"] = 1;
            values[valuesById[2] = "FEW_SEATS_AVAILABLE"] = 2;
            values[valuesById[3] = "STANDING_ROOM_ONLY"] = 3;
            values[valuesById[4] = "CRUSHED_STANDING_ROOM_ONLY"] = 4;
            values[valuesById[5] = "FULL"] = 5;
            values[valuesById[6] = "NOT_ACCEPTING_PASSENGERS"] = 6;
            values[valuesById[7] = "NO_DATA_AVAILABLE"] = 7;
            values[valuesById[8] = "NOT_BOARDABLE"] = 8;
            return values;
        })();

        VehiclePosition.CarriageDetails = (function() {

            const CarriageDetails = function (p) {
                if (p)
                    for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                        if (p[ks[i]] != null && ks[i] !== "__proto__")
                            this[ks[i]] = p[ks[i]];
            };

            CarriageDetails.prototype.id = "";
            CarriageDetails.prototype.label = "";
            CarriageDetails.prototype.occupancyStatus = 7;
            CarriageDetails.prototype.occupancyPercentage = -1;
            CarriageDetails.prototype.carriageSequence = 0;

            CarriageDetails.decode = function (r, l, z, q, g) {
                if (!(r instanceof $Reader))
                    r = $Reader.create(r);
                if (q === $undefined)
                    q = 0;
                if (q > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                var c, m, v;
                if (l === $undefined)
                    c = r.len;
                else {
                    c = r.pos + l;
                    if (c > r.len)
                        throw $RangeError("index out of range");
                    l = r.len;
                    r.len = c;
                }
                m = g || new $root.transit_realtime.VehiclePosition.CarriageDetails();
                while (r.pos < c) {
                    var s = r.pos;
                    var t = r.tag();
                    if (t === z) {
                        z = $undefined;
                        break;
                    }
                    var u = t & 7;
                    switch (t >>>= 3) {
                    case 1: {
                            if (u !== 2)
                                break;
                            m.id = r.string();
                            continue;
                        }
                    case 2: {
                            if (u !== 2)
                                break;
                            m.label = r.string();
                            continue;
                        }
                    case 3: {
                            if (u !== 0)
                                break;
                            v = r.int32();
                            if ($root.transit_realtime.VehiclePosition.OccupancyStatus[v] !== $undefined) {
                                m.occupancyStatus = v;
                            } else if (!r.discardUnknown) {
                                $util.makeProp(m, "$unknowns", false);
                                (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                            }
                            continue;
                        }
                    case 4: {
                            if (u !== 0)
                                break;
                            m.occupancyPercentage = r.int32();
                            continue;
                        }
                    case 5: {
                            if (u !== 0)
                                break;
                            m.carriageSequence = r.uint32();
                            continue;
                        }
                    }
                    r.skipType(u, q, t);
                    if (!r.discardUnknown) {
                        $util.makeProp(m, "$unknowns", false);
                        (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                    }
                }
                if (l !== $undefined) {
                    if (r.pos !== c)
                        throw $RangeError("index out of range");
                    r.len = l;
                }
                if (z !== $undefined)
                    throw $Error("missing end group");
                return m;
            };

            return CarriageDetails;
        })();

        return VehiclePosition;
    })();

    transit_realtime.Alert = (function() {

        const Alert = function (p) {
            this.activePeriod = [];
            this.communicationPeriod = [];
            this.impactPeriod = [];
            this.informedEntity = [];
            if (p)
                for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                    if (p[ks[i]] != null && ks[i] !== "__proto__")
                        this[ks[i]] = p[ks[i]];
        };

        Alert.prototype.activePeriod = $util.emptyArray;
        Alert.prototype.communicationPeriod = $util.emptyArray;
        Alert.prototype.impactPeriod = $util.emptyArray;
        Alert.prototype.informedEntity = $util.emptyArray;
        Alert.prototype.cause = 1;
        Alert.prototype.effect = 8;
        Alert.prototype.url = null;
        Alert.prototype.headerText = null;
        Alert.prototype.descriptionText = null;
        Alert.prototype.ttsHeaderText = null;
        Alert.prototype.ttsDescriptionText = null;
        Alert.prototype.severityLevel = 1;
        Alert.prototype.image = null;
        Alert.prototype.imageAlternativeText = null;
        Alert.prototype.causeDetail = null;
        Alert.prototype.effectDetail = null;

        Alert.decode = function (r, l, z, q, g) {
            if (!(r instanceof $Reader))
                r = $Reader.create(r);
            if (q === $undefined)
                q = 0;
            if (q > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var c, m, v;
            if (l === $undefined)
                c = r.len;
            else {
                c = r.pos + l;
                if (c > r.len)
                    throw $RangeError("index out of range");
                l = r.len;
                r.len = c;
            }
            m = g || new $root.transit_realtime.Alert();
            while (r.pos < c) {
                var s = r.pos;
                var t = r.tag();
                if (t === z) {
                    z = $undefined;
                    break;
                }
                var u = t & 7;
                switch (t >>>= 3) {
                case 1: {
                        if (u !== 2)
                            break;
                        if (!(m.activePeriod && m.activePeriod.length))
                            m.activePeriod = [];
                        m.activePeriod.push($root.transit_realtime.TimeRange.decode(r, r.size(), $undefined, q + 1));
                        continue;
                    }
                case 2: {
                        if (u !== 2)
                            break;
                        if (!(m.communicationPeriod && m.communicationPeriod.length))
                            m.communicationPeriod = [];
                        m.communicationPeriod.push($root.transit_realtime.TimeRange.decode(r, r.size(), $undefined, q + 1));
                        continue;
                    }
                case 3: {
                        if (u !== 2)
                            break;
                        if (!(m.impactPeriod && m.impactPeriod.length))
                            m.impactPeriod = [];
                        m.impactPeriod.push($root.transit_realtime.TimeRange.decode(r, r.size(), $undefined, q + 1));
                        continue;
                    }
                case 5: {
                        if (u !== 2)
                            break;
                        if (!(m.informedEntity && m.informedEntity.length))
                            m.informedEntity = [];
                        m.informedEntity.push($root.transit_realtime.EntitySelector.decode(r, r.size(), $undefined, q + 1));
                        continue;
                    }
                case 6: {
                        if (u !== 0)
                            break;
                        v = r.int32();
                        if ($root.transit_realtime.Alert.Cause[v] !== $undefined) {
                            m.cause = v;
                        } else if (!r.discardUnknown) {
                            $util.makeProp(m, "$unknowns", false);
                            (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                        }
                        continue;
                    }
                case 7: {
                        if (u !== 0)
                            break;
                        v = r.int32();
                        if ($root.transit_realtime.Alert.Effect[v] !== $undefined) {
                            m.effect = v;
                        } else if (!r.discardUnknown) {
                            $util.makeProp(m, "$unknowns", false);
                            (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                        }
                        continue;
                    }
                case 8: {
                        if (u !== 2)
                            break;
                        m.url = $root.transit_realtime.TranslatedString.decode(r, r.size(), $undefined, q + 1, m.url);
                        continue;
                    }
                case 10: {
                        if (u !== 2)
                            break;
                        m.headerText = $root.transit_realtime.TranslatedString.decode(r, r.size(), $undefined, q + 1, m.headerText);
                        continue;
                    }
                case 11: {
                        if (u !== 2)
                            break;
                        m.descriptionText = $root.transit_realtime.TranslatedString.decode(r, r.size(), $undefined, q + 1, m.descriptionText);
                        continue;
                    }
                case 12: {
                        if (u !== 2)
                            break;
                        m.ttsHeaderText = $root.transit_realtime.TranslatedString.decode(r, r.size(), $undefined, q + 1, m.ttsHeaderText);
                        continue;
                    }
                case 13: {
                        if (u !== 2)
                            break;
                        m.ttsDescriptionText = $root.transit_realtime.TranslatedString.decode(r, r.size(), $undefined, q + 1, m.ttsDescriptionText);
                        continue;
                    }
                case 14: {
                        if (u !== 0)
                            break;
                        v = r.int32();
                        if ($root.transit_realtime.Alert.SeverityLevel[v] !== $undefined) {
                            m.severityLevel = v;
                        } else if (!r.discardUnknown) {
                            $util.makeProp(m, "$unknowns", false);
                            (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                        }
                        continue;
                    }
                case 15: {
                        if (u !== 2)
                            break;
                        m.image = $root.transit_realtime.TranslatedImage.decode(r, r.size(), $undefined, q + 1, m.image);
                        continue;
                    }
                case 16: {
                        if (u !== 2)
                            break;
                        m.imageAlternativeText = $root.transit_realtime.TranslatedString.decode(r, r.size(), $undefined, q + 1, m.imageAlternativeText);
                        continue;
                    }
                case 17: {
                        if (u !== 2)
                            break;
                        m.causeDetail = $root.transit_realtime.TranslatedString.decode(r, r.size(), $undefined, q + 1, m.causeDetail);
                        continue;
                    }
                case 18: {
                        if (u !== 2)
                            break;
                        m.effectDetail = $root.transit_realtime.TranslatedString.decode(r, r.size(), $undefined, q + 1, m.effectDetail);
                        continue;
                    }
                }
                r.skipType(u, q, t);
                if (!r.discardUnknown) {
                    $util.makeProp(m, "$unknowns", false);
                    (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                }
            }
            if (l !== $undefined) {
                if (r.pos !== c)
                    throw $RangeError("index out of range");
                r.len = l;
            }
            if (z !== $undefined)
                throw $Error("missing end group");
            return m;
        };

        Alert.Cause = (function() {
            const valuesById = $Object.create(null), values = $Object.create(valuesById);
            values[valuesById[1] = "UNKNOWN_CAUSE"] = 1;
            values[valuesById[2] = "OTHER_CAUSE"] = 2;
            values[valuesById[3] = "TECHNICAL_PROBLEM"] = 3;
            values[valuesById[4] = "STRIKE"] = 4;
            values[valuesById[5] = "DEMONSTRATION"] = 5;
            values[valuesById[6] = "ACCIDENT"] = 6;
            values[valuesById[7] = "HOLIDAY"] = 7;
            values[valuesById[8] = "WEATHER"] = 8;
            values[valuesById[9] = "MAINTENANCE"] = 9;
            values[valuesById[10] = "CONSTRUCTION"] = 10;
            values[valuesById[11] = "POLICE_ACTIVITY"] = 11;
            values[valuesById[12] = "MEDICAL_EMERGENCY"] = 12;
            values[valuesById[13] = "SPECIAL_EVENT"] = 13;
            return values;
        })();

        Alert.Effect = (function() {
            const valuesById = $Object.create(null), values = $Object.create(valuesById);
            values[valuesById[1] = "NO_SERVICE"] = 1;
            values[valuesById[2] = "REDUCED_SERVICE"] = 2;
            values[valuesById[3] = "SIGNIFICANT_DELAYS"] = 3;
            values[valuesById[4] = "DETOUR"] = 4;
            values[valuesById[5] = "ADDITIONAL_SERVICE"] = 5;
            values[valuesById[6] = "MODIFIED_SERVICE"] = 6;
            values[valuesById[7] = "OTHER_EFFECT"] = 7;
            values[valuesById[8] = "UNKNOWN_EFFECT"] = 8;
            values[valuesById[9] = "STOP_MOVED"] = 9;
            values[valuesById[10] = "NO_EFFECT"] = 10;
            values[valuesById[11] = "ACCESSIBILITY_ISSUE"] = 11;
            return values;
        })();

        Alert.SeverityLevel = (function() {
            const valuesById = $Object.create(null), values = $Object.create(valuesById);
            values[valuesById[1] = "UNKNOWN_SEVERITY"] = 1;
            values[valuesById[2] = "INFO"] = 2;
            values[valuesById[3] = "WARNING"] = 3;
            values[valuesById[4] = "SEVERE"] = 4;
            return values;
        })();

        return Alert;
    })();

    transit_realtime.TimeRange = (function() {

        const TimeRange = function (p) {
            if (p)
                for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                    if (p[ks[i]] != null && ks[i] !== "__proto__")
                        this[ks[i]] = p[ks[i]];
        };

        TimeRange.prototype.start = $util.Long ? $util.Long.fromBits(0,0,true) : 0;
        TimeRange.prototype.end = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        TimeRange.decode = function (r, l, z, q, g) {
            if (!(r instanceof $Reader))
                r = $Reader.create(r);
            if (q === $undefined)
                q = 0;
            if (q > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var c, m;
            if (l === $undefined)
                c = r.len;
            else {
                c = r.pos + l;
                if (c > r.len)
                    throw $RangeError("index out of range");
                l = r.len;
                r.len = c;
            }
            m = g || new $root.transit_realtime.TimeRange();
            while (r.pos < c) {
                var s = r.pos;
                var t = r.tag();
                if (t === z) {
                    z = $undefined;
                    break;
                }
                var u = t & 7;
                switch (t >>>= 3) {
                case 1: {
                        if (u !== 0)
                            break;
                        m.start = r.uint64();
                        continue;
                    }
                case 2: {
                        if (u !== 0)
                            break;
                        m.end = r.uint64();
                        continue;
                    }
                }
                r.skipType(u, q, t);
                if (!r.discardUnknown) {
                    $util.makeProp(m, "$unknowns", false);
                    (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                }
            }
            if (l !== $undefined) {
                if (r.pos !== c)
                    throw $RangeError("index out of range");
                r.len = l;
            }
            if (z !== $undefined)
                throw $Error("missing end group");
            return m;
        };

        return TimeRange;
    })();

    transit_realtime.Position = (function() {

        const Position = function (p) {
            if (p)
                for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                    if (p[ks[i]] != null && ks[i] !== "__proto__")
                        this[ks[i]] = p[ks[i]];
        };

        Position.prototype.latitude = 0;
        Position.prototype.longitude = 0;
        Position.prototype.bearing = 0;
        Position.prototype.odometer = 0;
        Position.prototype.speed = 0;

        Position.decode = function (r, l, z, q, g) {
            if (!(r instanceof $Reader))
                r = $Reader.create(r);
            if (q === $undefined)
                q = 0;
            if (q > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var c, m;
            if (l === $undefined)
                c = r.len;
            else {
                c = r.pos + l;
                if (c > r.len)
                    throw $RangeError("index out of range");
                l = r.len;
                r.len = c;
            }
            m = g || new $root.transit_realtime.Position();
            while (r.pos < c) {
                var s = r.pos;
                var t = r.tag();
                if (t === z) {
                    z = $undefined;
                    break;
                }
                var u = t & 7;
                switch (t >>>= 3) {
                case 1: {
                        if (u !== 5)
                            break;
                        m.latitude = r.float();
                        continue;
                    }
                case 2: {
                        if (u !== 5)
                            break;
                        m.longitude = r.float();
                        continue;
                    }
                case 3: {
                        if (u !== 5)
                            break;
                        m.bearing = r.float();
                        continue;
                    }
                case 4: {
                        if (u !== 1)
                            break;
                        m.odometer = r.double();
                        continue;
                    }
                case 5: {
                        if (u !== 5)
                            break;
                        m.speed = r.float();
                        continue;
                    }
                }
                r.skipType(u, q, t);
                if (!r.discardUnknown) {
                    $util.makeProp(m, "$unknowns", false);
                    (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                }
            }
            if (l !== $undefined) {
                if (r.pos !== c)
                    throw $RangeError("index out of range");
                r.len = l;
            }
            if (z !== $undefined)
                throw $Error("missing end group");
            if (!$Object.hasOwnProperty.call(m, "latitude"))
                throw $util.ProtocolError("missing required 'latitude'", { instance: m });
            if (!$Object.hasOwnProperty.call(m, "longitude"))
                throw $util.ProtocolError("missing required 'longitude'", { instance: m });
            return m;
        };

        return Position;
    })();

    transit_realtime.TripDescriptor = (function() {

        const TripDescriptor = function (p) {
            if (p)
                for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                    if (p[ks[i]] != null && ks[i] !== "__proto__")
                        this[ks[i]] = p[ks[i]];
        };

        TripDescriptor.prototype.tripId = "";
        TripDescriptor.prototype.routeId = "";
        TripDescriptor.prototype.directionId = 0;
        TripDescriptor.prototype.startTime = "";
        TripDescriptor.prototype.startDate = "";
        TripDescriptor.prototype.scheduleRelationship = 0;
        TripDescriptor.prototype.modifiedTrip = null;
        TripDescriptor.prototype[".nyctTripDescriptor"] = null;

        TripDescriptor.decode = function (r, l, z, q, g) {
            if (!(r instanceof $Reader))
                r = $Reader.create(r);
            if (q === $undefined)
                q = 0;
            if (q > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var c, m, v;
            if (l === $undefined)
                c = r.len;
            else {
                c = r.pos + l;
                if (c > r.len)
                    throw $RangeError("index out of range");
                l = r.len;
                r.len = c;
            }
            m = g || new $root.transit_realtime.TripDescriptor();
            while (r.pos < c) {
                var s = r.pos;
                var t = r.tag();
                if (t === z) {
                    z = $undefined;
                    break;
                }
                var u = t & 7;
                switch (t >>>= 3) {
                case 1: {
                        if (u !== 2)
                            break;
                        m.tripId = r.string();
                        continue;
                    }
                case 5: {
                        if (u !== 2)
                            break;
                        m.routeId = r.string();
                        continue;
                    }
                case 6: {
                        if (u !== 0)
                            break;
                        m.directionId = r.uint32();
                        continue;
                    }
                case 2: {
                        if (u !== 2)
                            break;
                        m.startTime = r.string();
                        continue;
                    }
                case 3: {
                        if (u !== 2)
                            break;
                        m.startDate = r.string();
                        continue;
                    }
                case 4: {
                        if (u !== 0)
                            break;
                        v = r.int32();
                        if ($root.transit_realtime.TripDescriptor.ScheduleRelationship[v] !== $undefined) {
                            m.scheduleRelationship = v;
                        } else if (!r.discardUnknown) {
                            $util.makeProp(m, "$unknowns", false);
                            (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                        }
                        continue;
                    }
                case 7: {
                        if (u !== 2)
                            break;
                        m.modifiedTrip = $root.transit_realtime.TripDescriptor.ModifiedTripSelector.decode(r, r.size(), $undefined, q + 1, m.modifiedTrip);
                        continue;
                    }
                case 1001: {
                        if (u !== 2)
                            break;
                        m[".nyctTripDescriptor"] = $root.NyctTripDescriptor.decode(r, r.size(), $undefined, q + 1, m[".nyctTripDescriptor"]);
                        continue;
                    }
                }
                r.skipType(u, q, t);
                if (!r.discardUnknown) {
                    $util.makeProp(m, "$unknowns", false);
                    (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                }
            }
            if (l !== $undefined) {
                if (r.pos !== c)
                    throw $RangeError("index out of range");
                r.len = l;
            }
            if (z !== $undefined)
                throw $Error("missing end group");
            return m;
        };

        TripDescriptor.ScheduleRelationship = (function() {
            const valuesById = $Object.create(null), values = $Object.create(valuesById);
            values[valuesById[0] = "SCHEDULED"] = 0;
            values[valuesById[1] = "ADDED"] = 1;
            values[valuesById[2] = "UNSCHEDULED"] = 2;
            values[valuesById[3] = "CANCELED"] = 3;
            values[valuesById[5] = "REPLACEMENT"] = 5;
            values[valuesById[6] = "DUPLICATED"] = 6;
            values[valuesById[7] = "DELETED"] = 7;
            values[valuesById[8] = "NEW"] = 8;
            return values;
        })();

        TripDescriptor.ModifiedTripSelector = (function() {

            const ModifiedTripSelector = function (p) {
                if (p)
                    for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                        if (p[ks[i]] != null && ks[i] !== "__proto__")
                            this[ks[i]] = p[ks[i]];
            };

            ModifiedTripSelector.prototype.modificationsId = "";
            ModifiedTripSelector.prototype.affectedTripId = "";
            ModifiedTripSelector.prototype.startTime = "";
            ModifiedTripSelector.prototype.startDate = "";

            ModifiedTripSelector.decode = function (r, l, z, q, g) {
                if (!(r instanceof $Reader))
                    r = $Reader.create(r);
                if (q === $undefined)
                    q = 0;
                if (q > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                var c, m;
                if (l === $undefined)
                    c = r.len;
                else {
                    c = r.pos + l;
                    if (c > r.len)
                        throw $RangeError("index out of range");
                    l = r.len;
                    r.len = c;
                }
                m = g || new $root.transit_realtime.TripDescriptor.ModifiedTripSelector();
                while (r.pos < c) {
                    var s = r.pos;
                    var t = r.tag();
                    if (t === z) {
                        z = $undefined;
                        break;
                    }
                    var u = t & 7;
                    switch (t >>>= 3) {
                    case 1: {
                            if (u !== 2)
                                break;
                            m.modificationsId = r.string();
                            continue;
                        }
                    case 2: {
                            if (u !== 2)
                                break;
                            m.affectedTripId = r.string();
                            continue;
                        }
                    case 3: {
                            if (u !== 2)
                                break;
                            m.startTime = r.string();
                            continue;
                        }
                    case 4: {
                            if (u !== 2)
                                break;
                            m.startDate = r.string();
                            continue;
                        }
                    }
                    r.skipType(u, q, t);
                    if (!r.discardUnknown) {
                        $util.makeProp(m, "$unknowns", false);
                        (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                    }
                }
                if (l !== $undefined) {
                    if (r.pos !== c)
                        throw $RangeError("index out of range");
                    r.len = l;
                }
                if (z !== $undefined)
                    throw $Error("missing end group");
                return m;
            };

            return ModifiedTripSelector;
        })();

        return TripDescriptor;
    })();

    transit_realtime.VehicleDescriptor = (function() {

        const VehicleDescriptor = function (p) {
            if (p)
                for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                    if (p[ks[i]] != null && ks[i] !== "__proto__")
                        this[ks[i]] = p[ks[i]];
        };

        VehicleDescriptor.prototype.id = "";
        VehicleDescriptor.prototype.label = "";
        VehicleDescriptor.prototype.licensePlate = "";
        VehicleDescriptor.prototype.wheelchairAccessible = 0;

        VehicleDescriptor.decode = function (r, l, z, q, g) {
            if (!(r instanceof $Reader))
                r = $Reader.create(r);
            if (q === $undefined)
                q = 0;
            if (q > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var c, m, v;
            if (l === $undefined)
                c = r.len;
            else {
                c = r.pos + l;
                if (c > r.len)
                    throw $RangeError("index out of range");
                l = r.len;
                r.len = c;
            }
            m = g || new $root.transit_realtime.VehicleDescriptor();
            while (r.pos < c) {
                var s = r.pos;
                var t = r.tag();
                if (t === z) {
                    z = $undefined;
                    break;
                }
                var u = t & 7;
                switch (t >>>= 3) {
                case 1: {
                        if (u !== 2)
                            break;
                        m.id = r.string();
                        continue;
                    }
                case 2: {
                        if (u !== 2)
                            break;
                        m.label = r.string();
                        continue;
                    }
                case 3: {
                        if (u !== 2)
                            break;
                        m.licensePlate = r.string();
                        continue;
                    }
                case 4: {
                        if (u !== 0)
                            break;
                        v = r.int32();
                        if ($root.transit_realtime.VehicleDescriptor.WheelchairAccessible[v] !== $undefined) {
                            m.wheelchairAccessible = v;
                        } else if (!r.discardUnknown) {
                            $util.makeProp(m, "$unknowns", false);
                            (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                        }
                        continue;
                    }
                }
                r.skipType(u, q, t);
                if (!r.discardUnknown) {
                    $util.makeProp(m, "$unknowns", false);
                    (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                }
            }
            if (l !== $undefined) {
                if (r.pos !== c)
                    throw $RangeError("index out of range");
                r.len = l;
            }
            if (z !== $undefined)
                throw $Error("missing end group");
            return m;
        };

        VehicleDescriptor.WheelchairAccessible = (function() {
            const valuesById = $Object.create(null), values = $Object.create(valuesById);
            values[valuesById[0] = "NO_VALUE"] = 0;
            values[valuesById[1] = "UNKNOWN"] = 1;
            values[valuesById[2] = "WHEELCHAIR_ACCESSIBLE"] = 2;
            values[valuesById[3] = "WHEELCHAIR_INACCESSIBLE"] = 3;
            return values;
        })();

        return VehicleDescriptor;
    })();

    transit_realtime.EntitySelector = (function() {

        const EntitySelector = function (p) {
            if (p)
                for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                    if (p[ks[i]] != null && ks[i] !== "__proto__")
                        this[ks[i]] = p[ks[i]];
        };

        EntitySelector.prototype.agencyId = "";
        EntitySelector.prototype.routeId = "";
        EntitySelector.prototype.routeType = 0;
        EntitySelector.prototype.trip = null;
        EntitySelector.prototype.stopId = "";
        EntitySelector.prototype.directionId = 0;

        EntitySelector.decode = function (r, l, z, q, g) {
            if (!(r instanceof $Reader))
                r = $Reader.create(r);
            if (q === $undefined)
                q = 0;
            if (q > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var c, m;
            if (l === $undefined)
                c = r.len;
            else {
                c = r.pos + l;
                if (c > r.len)
                    throw $RangeError("index out of range");
                l = r.len;
                r.len = c;
            }
            m = g || new $root.transit_realtime.EntitySelector();
            while (r.pos < c) {
                var s = r.pos;
                var t = r.tag();
                if (t === z) {
                    z = $undefined;
                    break;
                }
                var u = t & 7;
                switch (t >>>= 3) {
                case 1: {
                        if (u !== 2)
                            break;
                        m.agencyId = r.string();
                        continue;
                    }
                case 2: {
                        if (u !== 2)
                            break;
                        m.routeId = r.string();
                        continue;
                    }
                case 3: {
                        if (u !== 0)
                            break;
                        m.routeType = r.int32();
                        continue;
                    }
                case 4: {
                        if (u !== 2)
                            break;
                        m.trip = $root.transit_realtime.TripDescriptor.decode(r, r.size(), $undefined, q + 1, m.trip);
                        continue;
                    }
                case 5: {
                        if (u !== 2)
                            break;
                        m.stopId = r.string();
                        continue;
                    }
                case 6: {
                        if (u !== 0)
                            break;
                        m.directionId = r.uint32();
                        continue;
                    }
                }
                r.skipType(u, q, t);
                if (!r.discardUnknown) {
                    $util.makeProp(m, "$unknowns", false);
                    (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                }
            }
            if (l !== $undefined) {
                if (r.pos !== c)
                    throw $RangeError("index out of range");
                r.len = l;
            }
            if (z !== $undefined)
                throw $Error("missing end group");
            return m;
        };

        return EntitySelector;
    })();

    transit_realtime.TranslatedString = (function() {

        const TranslatedString = function (p) {
            this.translation = [];
            if (p)
                for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                    if (p[ks[i]] != null && ks[i] !== "__proto__")
                        this[ks[i]] = p[ks[i]];
        };

        TranslatedString.prototype.translation = $util.emptyArray;

        TranslatedString.decode = function (r, l, z, q, g) {
            if (!(r instanceof $Reader))
                r = $Reader.create(r);
            if (q === $undefined)
                q = 0;
            if (q > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var c, m;
            if (l === $undefined)
                c = r.len;
            else {
                c = r.pos + l;
                if (c > r.len)
                    throw $RangeError("index out of range");
                l = r.len;
                r.len = c;
            }
            m = g || new $root.transit_realtime.TranslatedString();
            while (r.pos < c) {
                var s = r.pos;
                var t = r.tag();
                if (t === z) {
                    z = $undefined;
                    break;
                }
                var u = t & 7;
                switch (t >>>= 3) {
                case 1: {
                        if (u !== 2)
                            break;
                        if (!(m.translation && m.translation.length))
                            m.translation = [];
                        m.translation.push($root.transit_realtime.TranslatedString.Translation.decode(r, r.size(), $undefined, q + 1));
                        continue;
                    }
                }
                r.skipType(u, q, t);
                if (!r.discardUnknown) {
                    $util.makeProp(m, "$unknowns", false);
                    (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                }
            }
            if (l !== $undefined) {
                if (r.pos !== c)
                    throw $RangeError("index out of range");
                r.len = l;
            }
            if (z !== $undefined)
                throw $Error("missing end group");
            return m;
        };

        TranslatedString.Translation = (function() {

            const Translation = function (p) {
                if (p)
                    for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                        if (p[ks[i]] != null && ks[i] !== "__proto__")
                            this[ks[i]] = p[ks[i]];
            };

            Translation.prototype.text = "";
            Translation.prototype.language = "";

            Translation.decode = function (r, l, z, q, g) {
                if (!(r instanceof $Reader))
                    r = $Reader.create(r);
                if (q === $undefined)
                    q = 0;
                if (q > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                var c, m;
                if (l === $undefined)
                    c = r.len;
                else {
                    c = r.pos + l;
                    if (c > r.len)
                        throw $RangeError("index out of range");
                    l = r.len;
                    r.len = c;
                }
                m = g || new $root.transit_realtime.TranslatedString.Translation();
                while (r.pos < c) {
                    var s = r.pos;
                    var t = r.tag();
                    if (t === z) {
                        z = $undefined;
                        break;
                    }
                    var u = t & 7;
                    switch (t >>>= 3) {
                    case 1: {
                            if (u !== 2)
                                break;
                            m.text = r.string();
                            continue;
                        }
                    case 2: {
                            if (u !== 2)
                                break;
                            m.language = r.string();
                            continue;
                        }
                    }
                    r.skipType(u, q, t);
                    if (!r.discardUnknown) {
                        $util.makeProp(m, "$unknowns", false);
                        (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                    }
                }
                if (l !== $undefined) {
                    if (r.pos !== c)
                        throw $RangeError("index out of range");
                    r.len = l;
                }
                if (z !== $undefined)
                    throw $Error("missing end group");
                if (!$Object.hasOwnProperty.call(m, "text"))
                    throw $util.ProtocolError("missing required 'text'", { instance: m });
                return m;
            };

            return Translation;
        })();

        return TranslatedString;
    })();

    transit_realtime.TranslatedImage = (function() {

        const TranslatedImage = function (p) {
            this.localizedImage = [];
            if (p)
                for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                    if (p[ks[i]] != null && ks[i] !== "__proto__")
                        this[ks[i]] = p[ks[i]];
        };

        TranslatedImage.prototype.localizedImage = $util.emptyArray;

        TranslatedImage.decode = function (r, l, z, q, g) {
            if (!(r instanceof $Reader))
                r = $Reader.create(r);
            if (q === $undefined)
                q = 0;
            if (q > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var c, m;
            if (l === $undefined)
                c = r.len;
            else {
                c = r.pos + l;
                if (c > r.len)
                    throw $RangeError("index out of range");
                l = r.len;
                r.len = c;
            }
            m = g || new $root.transit_realtime.TranslatedImage();
            while (r.pos < c) {
                var s = r.pos;
                var t = r.tag();
                if (t === z) {
                    z = $undefined;
                    break;
                }
                var u = t & 7;
                switch (t >>>= 3) {
                case 1: {
                        if (u !== 2)
                            break;
                        if (!(m.localizedImage && m.localizedImage.length))
                            m.localizedImage = [];
                        m.localizedImage.push($root.transit_realtime.TranslatedImage.LocalizedImage.decode(r, r.size(), $undefined, q + 1));
                        continue;
                    }
                }
                r.skipType(u, q, t);
                if (!r.discardUnknown) {
                    $util.makeProp(m, "$unknowns", false);
                    (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                }
            }
            if (l !== $undefined) {
                if (r.pos !== c)
                    throw $RangeError("index out of range");
                r.len = l;
            }
            if (z !== $undefined)
                throw $Error("missing end group");
            return m;
        };

        TranslatedImage.LocalizedImage = (function() {

            const LocalizedImage = function (p) {
                if (p)
                    for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                        if (p[ks[i]] != null && ks[i] !== "__proto__")
                            this[ks[i]] = p[ks[i]];
            };

            LocalizedImage.prototype.url = "";
            LocalizedImage.prototype.mediaType = "";
            LocalizedImage.prototype.language = "";

            LocalizedImage.decode = function (r, l, z, q, g) {
                if (!(r instanceof $Reader))
                    r = $Reader.create(r);
                if (q === $undefined)
                    q = 0;
                if (q > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                var c, m;
                if (l === $undefined)
                    c = r.len;
                else {
                    c = r.pos + l;
                    if (c > r.len)
                        throw $RangeError("index out of range");
                    l = r.len;
                    r.len = c;
                }
                m = g || new $root.transit_realtime.TranslatedImage.LocalizedImage();
                while (r.pos < c) {
                    var s = r.pos;
                    var t = r.tag();
                    if (t === z) {
                        z = $undefined;
                        break;
                    }
                    var u = t & 7;
                    switch (t >>>= 3) {
                    case 1: {
                            if (u !== 2)
                                break;
                            m.url = r.string();
                            continue;
                        }
                    case 2: {
                            if (u !== 2)
                                break;
                            m.mediaType = r.string();
                            continue;
                        }
                    case 3: {
                            if (u !== 2)
                                break;
                            m.language = r.string();
                            continue;
                        }
                    }
                    r.skipType(u, q, t);
                    if (!r.discardUnknown) {
                        $util.makeProp(m, "$unknowns", false);
                        (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                    }
                }
                if (l !== $undefined) {
                    if (r.pos !== c)
                        throw $RangeError("index out of range");
                    r.len = l;
                }
                if (z !== $undefined)
                    throw $Error("missing end group");
                if (!$Object.hasOwnProperty.call(m, "url"))
                    throw $util.ProtocolError("missing required 'url'", { instance: m });
                if (!$Object.hasOwnProperty.call(m, "mediaType"))
                    throw $util.ProtocolError("missing required 'mediaType'", { instance: m });
                return m;
            };

            return LocalizedImage;
        })();

        return TranslatedImage;
    })();

    transit_realtime.Shape = (function() {

        const Shape = function (p) {
            if (p)
                for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                    if (p[ks[i]] != null && ks[i] !== "__proto__")
                        this[ks[i]] = p[ks[i]];
        };

        Shape.prototype.shapeId = "";
        Shape.prototype.encodedPolyline = "";

        Shape.decode = function (r, l, z, q, g) {
            if (!(r instanceof $Reader))
                r = $Reader.create(r);
            if (q === $undefined)
                q = 0;
            if (q > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var c, m;
            if (l === $undefined)
                c = r.len;
            else {
                c = r.pos + l;
                if (c > r.len)
                    throw $RangeError("index out of range");
                l = r.len;
                r.len = c;
            }
            m = g || new $root.transit_realtime.Shape();
            while (r.pos < c) {
                var s = r.pos;
                var t = r.tag();
                if (t === z) {
                    z = $undefined;
                    break;
                }
                var u = t & 7;
                switch (t >>>= 3) {
                case 1: {
                        if (u !== 2)
                            break;
                        m.shapeId = r.string();
                        continue;
                    }
                case 2: {
                        if (u !== 2)
                            break;
                        m.encodedPolyline = r.string();
                        continue;
                    }
                }
                r.skipType(u, q, t);
                if (!r.discardUnknown) {
                    $util.makeProp(m, "$unknowns", false);
                    (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                }
            }
            if (l !== $undefined) {
                if (r.pos !== c)
                    throw $RangeError("index out of range");
                r.len = l;
            }
            if (z !== $undefined)
                throw $Error("missing end group");
            return m;
        };

        return Shape;
    })();

    transit_realtime.Stop = (function() {

        const Stop = function (p) {
            if (p)
                for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                    if (p[ks[i]] != null && ks[i] !== "__proto__")
                        this[ks[i]] = p[ks[i]];
        };

        Stop.prototype.stopId = "";
        Stop.prototype.stopCode = null;
        Stop.prototype.stopName = null;
        Stop.prototype.ttsStopName = null;
        Stop.prototype.stopDesc = null;
        Stop.prototype.stopLat = 0;
        Stop.prototype.stopLon = 0;
        Stop.prototype.zoneId = "";
        Stop.prototype.stopUrl = null;
        Stop.prototype.parentStation = "";
        Stop.prototype.stopTimezone = "";
        Stop.prototype.wheelchairBoarding = 0;
        Stop.prototype.levelId = "";
        Stop.prototype.platformCode = null;

        Stop.decode = function (r, l, z, q, g) {
            if (!(r instanceof $Reader))
                r = $Reader.create(r);
            if (q === $undefined)
                q = 0;
            if (q > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var c, m, v;
            if (l === $undefined)
                c = r.len;
            else {
                c = r.pos + l;
                if (c > r.len)
                    throw $RangeError("index out of range");
                l = r.len;
                r.len = c;
            }
            m = g || new $root.transit_realtime.Stop();
            while (r.pos < c) {
                var s = r.pos;
                var t = r.tag();
                if (t === z) {
                    z = $undefined;
                    break;
                }
                var u = t & 7;
                switch (t >>>= 3) {
                case 1: {
                        if (u !== 2)
                            break;
                        m.stopId = r.string();
                        continue;
                    }
                case 2: {
                        if (u !== 2)
                            break;
                        m.stopCode = $root.transit_realtime.TranslatedString.decode(r, r.size(), $undefined, q + 1, m.stopCode);
                        continue;
                    }
                case 3: {
                        if (u !== 2)
                            break;
                        m.stopName = $root.transit_realtime.TranslatedString.decode(r, r.size(), $undefined, q + 1, m.stopName);
                        continue;
                    }
                case 4: {
                        if (u !== 2)
                            break;
                        m.ttsStopName = $root.transit_realtime.TranslatedString.decode(r, r.size(), $undefined, q + 1, m.ttsStopName);
                        continue;
                    }
                case 5: {
                        if (u !== 2)
                            break;
                        m.stopDesc = $root.transit_realtime.TranslatedString.decode(r, r.size(), $undefined, q + 1, m.stopDesc);
                        continue;
                    }
                case 6: {
                        if (u !== 5)
                            break;
                        m.stopLat = r.float();
                        continue;
                    }
                case 7: {
                        if (u !== 5)
                            break;
                        m.stopLon = r.float();
                        continue;
                    }
                case 8: {
                        if (u !== 2)
                            break;
                        m.zoneId = r.string();
                        continue;
                    }
                case 9: {
                        if (u !== 2)
                            break;
                        m.stopUrl = $root.transit_realtime.TranslatedString.decode(r, r.size(), $undefined, q + 1, m.stopUrl);
                        continue;
                    }
                case 11: {
                        if (u !== 2)
                            break;
                        m.parentStation = r.string();
                        continue;
                    }
                case 12: {
                        if (u !== 2)
                            break;
                        m.stopTimezone = r.string();
                        continue;
                    }
                case 13: {
                        if (u !== 0)
                            break;
                        v = r.int32();
                        if ($root.transit_realtime.Stop.WheelchairBoarding[v] !== $undefined) {
                            m.wheelchairBoarding = v;
                        } else if (!r.discardUnknown) {
                            $util.makeProp(m, "$unknowns", false);
                            (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                        }
                        continue;
                    }
                case 14: {
                        if (u !== 2)
                            break;
                        m.levelId = r.string();
                        continue;
                    }
                case 15: {
                        if (u !== 2)
                            break;
                        m.platformCode = $root.transit_realtime.TranslatedString.decode(r, r.size(), $undefined, q + 1, m.platformCode);
                        continue;
                    }
                }
                r.skipType(u, q, t);
                if (!r.discardUnknown) {
                    $util.makeProp(m, "$unknowns", false);
                    (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                }
            }
            if (l !== $undefined) {
                if (r.pos !== c)
                    throw $RangeError("index out of range");
                r.len = l;
            }
            if (z !== $undefined)
                throw $Error("missing end group");
            return m;
        };

        Stop.WheelchairBoarding = (function() {
            const valuesById = $Object.create(null), values = $Object.create(valuesById);
            values[valuesById[0] = "UNKNOWN"] = 0;
            values[valuesById[1] = "AVAILABLE"] = 1;
            values[valuesById[2] = "NOT_AVAILABLE"] = 2;
            return values;
        })();

        return Stop;
    })();

    transit_realtime.TripModifications = (function() {

        const TripModifications = function (p) {
            this.selectedTrips = [];
            this.startTimes = [];
            this.serviceDates = [];
            this.modifications = [];
            if (p)
                for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                    if (p[ks[i]] != null && ks[i] !== "__proto__")
                        this[ks[i]] = p[ks[i]];
        };

        TripModifications.prototype.selectedTrips = $util.emptyArray;
        TripModifications.prototype.startTimes = $util.emptyArray;
        TripModifications.prototype.serviceDates = $util.emptyArray;
        TripModifications.prototype.modifications = $util.emptyArray;

        TripModifications.decode = function (r, l, z, q, g) {
            if (!(r instanceof $Reader))
                r = $Reader.create(r);
            if (q === $undefined)
                q = 0;
            if (q > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var c, m;
            if (l === $undefined)
                c = r.len;
            else {
                c = r.pos + l;
                if (c > r.len)
                    throw $RangeError("index out of range");
                l = r.len;
                r.len = c;
            }
            m = g || new $root.transit_realtime.TripModifications();
            while (r.pos < c) {
                var s = r.pos;
                var t = r.tag();
                if (t === z) {
                    z = $undefined;
                    break;
                }
                var u = t & 7;
                switch (t >>>= 3) {
                case 1: {
                        if (u !== 2)
                            break;
                        if (!(m.selectedTrips && m.selectedTrips.length))
                            m.selectedTrips = [];
                        m.selectedTrips.push($root.transit_realtime.TripModifications.SelectedTrips.decode(r, r.size(), $undefined, q + 1));
                        continue;
                    }
                case 2: {
                        if (u !== 2)
                            break;
                        if (!(m.startTimes && m.startTimes.length))
                            m.startTimes = [];
                        m.startTimes.push(r.string());
                        continue;
                    }
                case 3: {
                        if (u !== 2)
                            break;
                        if (!(m.serviceDates && m.serviceDates.length))
                            m.serviceDates = [];
                        m.serviceDates.push(r.string());
                        continue;
                    }
                case 4: {
                        if (u !== 2)
                            break;
                        if (!(m.modifications && m.modifications.length))
                            m.modifications = [];
                        m.modifications.push($root.transit_realtime.TripModifications.Modification.decode(r, r.size(), $undefined, q + 1));
                        continue;
                    }
                }
                r.skipType(u, q, t);
                if (!r.discardUnknown) {
                    $util.makeProp(m, "$unknowns", false);
                    (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                }
            }
            if (l !== $undefined) {
                if (r.pos !== c)
                    throw $RangeError("index out of range");
                r.len = l;
            }
            if (z !== $undefined)
                throw $Error("missing end group");
            return m;
        };

        TripModifications.Modification = (function() {

            const Modification = function (p) {
                this.replacementStops = [];
                if (p)
                    for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                        if (p[ks[i]] != null && ks[i] !== "__proto__")
                            this[ks[i]] = p[ks[i]];
            };

            Modification.prototype.startStopSelector = null;
            Modification.prototype.endStopSelector = null;
            Modification.prototype.propagatedModificationDelay = 0;
            Modification.prototype.replacementStops = $util.emptyArray;
            Modification.prototype.serviceAlertId = "";
            Modification.prototype.lastModifiedTime = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

            Modification.decode = function (r, l, z, q, g) {
                if (!(r instanceof $Reader))
                    r = $Reader.create(r);
                if (q === $undefined)
                    q = 0;
                if (q > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                var c, m;
                if (l === $undefined)
                    c = r.len;
                else {
                    c = r.pos + l;
                    if (c > r.len)
                        throw $RangeError("index out of range");
                    l = r.len;
                    r.len = c;
                }
                m = g || new $root.transit_realtime.TripModifications.Modification();
                while (r.pos < c) {
                    var s = r.pos;
                    var t = r.tag();
                    if (t === z) {
                        z = $undefined;
                        break;
                    }
                    var u = t & 7;
                    switch (t >>>= 3) {
                    case 1: {
                            if (u !== 2)
                                break;
                            m.startStopSelector = $root.transit_realtime.StopSelector.decode(r, r.size(), $undefined, q + 1, m.startStopSelector);
                            continue;
                        }
                    case 2: {
                            if (u !== 2)
                                break;
                            m.endStopSelector = $root.transit_realtime.StopSelector.decode(r, r.size(), $undefined, q + 1, m.endStopSelector);
                            continue;
                        }
                    case 3: {
                            if (u !== 0)
                                break;
                            m.propagatedModificationDelay = r.int32();
                            continue;
                        }
                    case 4: {
                            if (u !== 2)
                                break;
                            if (!(m.replacementStops && m.replacementStops.length))
                                m.replacementStops = [];
                            m.replacementStops.push($root.transit_realtime.ReplacementStop.decode(r, r.size(), $undefined, q + 1));
                            continue;
                        }
                    case 5: {
                            if (u !== 2)
                                break;
                            m.serviceAlertId = r.string();
                            continue;
                        }
                    case 6: {
                            if (u !== 0)
                                break;
                            m.lastModifiedTime = r.uint64();
                            continue;
                        }
                    }
                    r.skipType(u, q, t);
                    if (!r.discardUnknown) {
                        $util.makeProp(m, "$unknowns", false);
                        (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                    }
                }
                if (l !== $undefined) {
                    if (r.pos !== c)
                        throw $RangeError("index out of range");
                    r.len = l;
                }
                if (z !== $undefined)
                    throw $Error("missing end group");
                return m;
            };

            return Modification;
        })();

        TripModifications.SelectedTrips = (function() {

            const SelectedTrips = function (p) {
                this.tripIds = [];
                if (p)
                    for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                        if (p[ks[i]] != null && ks[i] !== "__proto__")
                            this[ks[i]] = p[ks[i]];
            };

            SelectedTrips.prototype.tripIds = $util.emptyArray;
            SelectedTrips.prototype.shapeId = "";

            SelectedTrips.decode = function (r, l, z, q, g) {
                if (!(r instanceof $Reader))
                    r = $Reader.create(r);
                if (q === $undefined)
                    q = 0;
                if (q > $Reader.recursionLimit)
                    throw $Error("max depth exceeded");
                var c, m;
                if (l === $undefined)
                    c = r.len;
                else {
                    c = r.pos + l;
                    if (c > r.len)
                        throw $RangeError("index out of range");
                    l = r.len;
                    r.len = c;
                }
                m = g || new $root.transit_realtime.TripModifications.SelectedTrips();
                while (r.pos < c) {
                    var s = r.pos;
                    var t = r.tag();
                    if (t === z) {
                        z = $undefined;
                        break;
                    }
                    var u = t & 7;
                    switch (t >>>= 3) {
                    case 1: {
                            if (u !== 2)
                                break;
                            if (!(m.tripIds && m.tripIds.length))
                                m.tripIds = [];
                            m.tripIds.push(r.string());
                            continue;
                        }
                    case 2: {
                            if (u !== 2)
                                break;
                            m.shapeId = r.string();
                            continue;
                        }
                    }
                    r.skipType(u, q, t);
                    if (!r.discardUnknown) {
                        $util.makeProp(m, "$unknowns", false);
                        (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                    }
                }
                if (l !== $undefined) {
                    if (r.pos !== c)
                        throw $RangeError("index out of range");
                    r.len = l;
                }
                if (z !== $undefined)
                    throw $Error("missing end group");
                return m;
            };

            return SelectedTrips;
        })();

        return TripModifications;
    })();

    transit_realtime.StopSelector = (function() {

        const StopSelector = function (p) {
            if (p)
                for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                    if (p[ks[i]] != null && ks[i] !== "__proto__")
                        this[ks[i]] = p[ks[i]];
        };

        StopSelector.prototype.stopSequence = 0;
        StopSelector.prototype.stopId = "";

        StopSelector.decode = function (r, l, z, q, g) {
            if (!(r instanceof $Reader))
                r = $Reader.create(r);
            if (q === $undefined)
                q = 0;
            if (q > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var c, m;
            if (l === $undefined)
                c = r.len;
            else {
                c = r.pos + l;
                if (c > r.len)
                    throw $RangeError("index out of range");
                l = r.len;
                r.len = c;
            }
            m = g || new $root.transit_realtime.StopSelector();
            while (r.pos < c) {
                var s = r.pos;
                var t = r.tag();
                if (t === z) {
                    z = $undefined;
                    break;
                }
                var u = t & 7;
                switch (t >>>= 3) {
                case 1: {
                        if (u !== 0)
                            break;
                        m.stopSequence = r.uint32();
                        continue;
                    }
                case 2: {
                        if (u !== 2)
                            break;
                        m.stopId = r.string();
                        continue;
                    }
                }
                r.skipType(u, q, t);
                if (!r.discardUnknown) {
                    $util.makeProp(m, "$unknowns", false);
                    (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                }
            }
            if (l !== $undefined) {
                if (r.pos !== c)
                    throw $RangeError("index out of range");
                r.len = l;
            }
            if (z !== $undefined)
                throw $Error("missing end group");
            return m;
        };

        return StopSelector;
    })();

    transit_realtime.ReplacementStop = (function() {

        const ReplacementStop = function (p) {
            if (p)
                for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                    if (p[ks[i]] != null && ks[i] !== "__proto__")
                        this[ks[i]] = p[ks[i]];
        };

        ReplacementStop.prototype.travelTimeToStop = 0;
        ReplacementStop.prototype.stopId = "";

        ReplacementStop.decode = function (r, l, z, q, g) {
            if (!(r instanceof $Reader))
                r = $Reader.create(r);
            if (q === $undefined)
                q = 0;
            if (q > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            var c, m;
            if (l === $undefined)
                c = r.len;
            else {
                c = r.pos + l;
                if (c > r.len)
                    throw $RangeError("index out of range");
                l = r.len;
                r.len = c;
            }
            m = g || new $root.transit_realtime.ReplacementStop();
            while (r.pos < c) {
                var s = r.pos;
                var t = r.tag();
                if (t === z) {
                    z = $undefined;
                    break;
                }
                var u = t & 7;
                switch (t >>>= 3) {
                case 1: {
                        if (u !== 0)
                            break;
                        m.travelTimeToStop = r.int32();
                        continue;
                    }
                case 2: {
                        if (u !== 2)
                            break;
                        m.stopId = r.string();
                        continue;
                    }
                }
                r.skipType(u, q, t);
                if (!r.discardUnknown) {
                    $util.makeProp(m, "$unknowns", false);
                    (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                }
            }
            if (l !== $undefined) {
                if (r.pos !== c)
                    throw $RangeError("index out of range");
                r.len = l;
            }
            if (z !== $undefined)
                throw $Error("missing end group");
            return m;
        };

        return ReplacementStop;
    })();

    return transit_realtime;
})();

export const TripReplacementPeriod = $root.TripReplacementPeriod = (() => {

    const TripReplacementPeriod = function (p) {
        if (p)
            for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                if (p[ks[i]] != null && ks[i] !== "__proto__")
                    this[ks[i]] = p[ks[i]];
    };

    TripReplacementPeriod.prototype.routeId = "";
    TripReplacementPeriod.prototype.replacementPeriod = null;

    TripReplacementPeriod.decode = function (r, l, z, q, g) {
        if (!(r instanceof $Reader))
            r = $Reader.create(r);
        if (q === $undefined)
            q = 0;
        if (q > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        var c, m;
        if (l === $undefined)
            c = r.len;
        else {
            c = r.pos + l;
            if (c > r.len)
                throw $RangeError("index out of range");
            l = r.len;
            r.len = c;
        }
        m = g || new $root.TripReplacementPeriod();
        while (r.pos < c) {
            var s = r.pos;
            var t = r.tag();
            if (t === z) {
                z = $undefined;
                break;
            }
            var u = t & 7;
            switch (t >>>= 3) {
            case 1: {
                    if (u !== 2)
                        break;
                    m.routeId = r.string();
                    continue;
                }
            case 2: {
                    if (u !== 2)
                        break;
                    m.replacementPeriod = $root.transit_realtime.TimeRange.decode(r, r.size(), $undefined, q + 1, m.replacementPeriod);
                    continue;
                }
            }
            r.skipType(u, q, t);
            if (!r.discardUnknown) {
                $util.makeProp(m, "$unknowns", false);
                (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
            }
        }
        if (l !== $undefined) {
            if (r.pos !== c)
                throw $RangeError("index out of range");
            r.len = l;
        }
        if (z !== $undefined)
            throw $Error("missing end group");
        return m;
    };

    return TripReplacementPeriod;
})();

export const NyctFeedHeader = $root.NyctFeedHeader = (() => {

    const NyctFeedHeader = function (p) {
        this.tripReplacementPeriod = [];
        if (p)
            for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                if (p[ks[i]] != null && ks[i] !== "__proto__")
                    this[ks[i]] = p[ks[i]];
    };

    NyctFeedHeader.prototype.nyctSubwayVersion = "";
    NyctFeedHeader.prototype.tripReplacementPeriod = $util.emptyArray;

    NyctFeedHeader.decode = function (r, l, z, q, g) {
        if (!(r instanceof $Reader))
            r = $Reader.create(r);
        if (q === $undefined)
            q = 0;
        if (q > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        var c, m;
        if (l === $undefined)
            c = r.len;
        else {
            c = r.pos + l;
            if (c > r.len)
                throw $RangeError("index out of range");
            l = r.len;
            r.len = c;
        }
        m = g || new $root.NyctFeedHeader();
        while (r.pos < c) {
            var s = r.pos;
            var t = r.tag();
            if (t === z) {
                z = $undefined;
                break;
            }
            var u = t & 7;
            switch (t >>>= 3) {
            case 1: {
                    if (u !== 2)
                        break;
                    m.nyctSubwayVersion = r.string();
                    continue;
                }
            case 2: {
                    if (u !== 2)
                        break;
                    if (!(m.tripReplacementPeriod && m.tripReplacementPeriod.length))
                        m.tripReplacementPeriod = [];
                    m.tripReplacementPeriod.push($root.TripReplacementPeriod.decode(r, r.size(), $undefined, q + 1));
                    continue;
                }
            }
            r.skipType(u, q, t);
            if (!r.discardUnknown) {
                $util.makeProp(m, "$unknowns", false);
                (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
            }
        }
        if (l !== $undefined) {
            if (r.pos !== c)
                throw $RangeError("index out of range");
            r.len = l;
        }
        if (z !== $undefined)
            throw $Error("missing end group");
        if (!$Object.hasOwnProperty.call(m, "nyctSubwayVersion"))
            throw $util.ProtocolError("missing required 'nyctSubwayVersion'", { instance: m });
        return m;
    };

    return NyctFeedHeader;
})();

export const NyctTripDescriptor = $root.NyctTripDescriptor = (() => {

    const NyctTripDescriptor = function (p) {
        if (p)
            for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                if (p[ks[i]] != null && ks[i] !== "__proto__")
                    this[ks[i]] = p[ks[i]];
    };

    NyctTripDescriptor.prototype.trainId = "";
    NyctTripDescriptor.prototype.isAssigned = false;
    NyctTripDescriptor.prototype.direction = 1;

    NyctTripDescriptor.decode = function (r, l, z, q, g) {
        if (!(r instanceof $Reader))
            r = $Reader.create(r);
        if (q === $undefined)
            q = 0;
        if (q > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        var c, m, v;
        if (l === $undefined)
            c = r.len;
        else {
            c = r.pos + l;
            if (c > r.len)
                throw $RangeError("index out of range");
            l = r.len;
            r.len = c;
        }
        m = g || new $root.NyctTripDescriptor();
        while (r.pos < c) {
            var s = r.pos;
            var t = r.tag();
            if (t === z) {
                z = $undefined;
                break;
            }
            var u = t & 7;
            switch (t >>>= 3) {
            case 1: {
                    if (u !== 2)
                        break;
                    m.trainId = r.string();
                    continue;
                }
            case 2: {
                    if (u !== 0)
                        break;
                    m.isAssigned = r.bool();
                    continue;
                }
            case 3: {
                    if (u !== 0)
                        break;
                    v = r.int32();
                    if ($root.NyctTripDescriptor.Direction[v] !== $undefined) {
                        m.direction = v;
                    } else if (!r.discardUnknown) {
                        $util.makeProp(m, "$unknowns", false);
                        (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
                    }
                    continue;
                }
            }
            r.skipType(u, q, t);
            if (!r.discardUnknown) {
                $util.makeProp(m, "$unknowns", false);
                (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
            }
        }
        if (l !== $undefined) {
            if (r.pos !== c)
                throw $RangeError("index out of range");
            r.len = l;
        }
        if (z !== $undefined)
            throw $Error("missing end group");
        return m;
    };

    NyctTripDescriptor.Direction = (function() {
        const valuesById = $Object.create(null), values = $Object.create(valuesById);
        values[valuesById[1] = "NORTH"] = 1;
        values[valuesById[2] = "EAST"] = 2;
        values[valuesById[3] = "SOUTH"] = 3;
        values[valuesById[4] = "WEST"] = 4;
        return values;
    })();

    return NyctTripDescriptor;
})();

export const NyctStopTimeUpdate = $root.NyctStopTimeUpdate = (() => {

    const NyctStopTimeUpdate = function (p) {
        if (p)
            for (var ks = $Object.keys(p), i = 0; i < ks.length; ++i)
                if (p[ks[i]] != null && ks[i] !== "__proto__")
                    this[ks[i]] = p[ks[i]];
    };

    NyctStopTimeUpdate.prototype.scheduledTrack = "";
    NyctStopTimeUpdate.prototype.actualTrack = "";

    NyctStopTimeUpdate.decode = function (r, l, z, q, g) {
        if (!(r instanceof $Reader))
            r = $Reader.create(r);
        if (q === $undefined)
            q = 0;
        if (q > $Reader.recursionLimit)
            throw $Error("max depth exceeded");
        var c, m;
        if (l === $undefined)
            c = r.len;
        else {
            c = r.pos + l;
            if (c > r.len)
                throw $RangeError("index out of range");
            l = r.len;
            r.len = c;
        }
        m = g || new $root.NyctStopTimeUpdate();
        while (r.pos < c) {
            var s = r.pos;
            var t = r.tag();
            if (t === z) {
                z = $undefined;
                break;
            }
            var u = t & 7;
            switch (t >>>= 3) {
            case 1: {
                    if (u !== 2)
                        break;
                    m.scheduledTrack = r.string();
                    continue;
                }
            case 2: {
                    if (u !== 2)
                        break;
                    m.actualTrack = r.string();
                    continue;
                }
            }
            r.skipType(u, q, t);
            if (!r.discardUnknown) {
                $util.makeProp(m, "$unknowns", false);
                (m.$unknowns || (m.$unknowns = [])).push(r.raw(s, r.pos));
            }
        }
        if (l !== $undefined) {
            if (r.pos !== c)
                throw $RangeError("index out of range");
            r.len = l;
        }
        if (z !== $undefined)
            throw $Error("missing end group");
        return m;
    };

    return NyctStopTimeUpdate;
})();

export {
  $root as default
};
