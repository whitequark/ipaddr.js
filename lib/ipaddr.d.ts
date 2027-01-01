export type IPvXRangeDefaults = 'unicast' | 'unspecified' | 'multicast' | 'linkLocal' | 'loopback' | 'reserved' | 'benchmarking' | 'amt';
export type IPv4Range = IPvXRangeDefaults | 'broadcast' | 'carrierGradeNat' | 'private' | 'as112';
export type IPv6Range = IPvXRangeDefaults | 'uniqueLocal' | 'ipv4Mapped' | 'deprecatedSiteLocal' | 'discard' | 'rfc6145' | 'rfc6052' | '6to4' | 'teredo' | 'as112v6' | 'deprecatedOrchid' | 'orchid2' | 'droneRemoteIdProtocolEntityTags' | 'segmentRouting';

export interface RangeList<T> {
    [name: string]: [T, number] | [T, number][];
}

// Common methods/properties for IPv4 and IPv6 classes.
// This is a type-only interface: there is no `IP` value at runtime.
export interface IP {
    prefixLengthFromSubnetMask(): number | null;
    toByteArray(): number[];
    toNormalizedString(): string;
    toString(): string;
}

export function fromByteArray(bytes: number[] | Uint8Array): IPv4 | IPv6;
export function isValid(addr: string): boolean;
export function isValidCIDR(addr: string): boolean;
export function parse(addr: string): IPv4 | IPv6;
export function parseCIDR(mask: string): [IPv4 | IPv6, number];
export function process(addr: string): IPv4 | IPv6;
export function subnetMatch<L extends RangeList<IPv4 | IPv6>, D extends string = 'unicast'>(addr: IPv4 | IPv6, rangeList: L, defaultName?: D): keyof L | D;

export class IPv4 implements IP {
    static broadcastAddressFromCIDR(addr: string): IPv4;
    static isIPv4(addr: string): boolean;
    static isValid(addr: string): boolean;
    static isValidCIDR(addr: string): boolean;
    static isValidFourPartDecimal(addr: string): boolean;
    static isValidCIDRFourPartDecimal(addr: string): boolean;
    static networkAddressFromCIDR(addr: string): IPv4;
    static parse(addr: string): IPv4;
    static parseCIDR(addr: string): [IPv4, number];
    static subnetMaskFromPrefixLength(prefix: number): IPv4;
    constructor(octets: number[] | Uint8Array);
    octets: number[]

    kind(): 'ipv4';
    match(what: IPv4 | IPv6 | [IPv4 | IPv6, number], bits?: number): boolean;
    prefixLengthFromSubnetMask(): number | null;
    range(): IPv4Range;
    subnetMatch<L extends RangeList<IPv4>, D extends string = 'unicast'>(rangeList: L, defaultName?: D): keyof L | D;
    toByteArray(): number[];
    toIPv4MappedAddress(): IPv6;
    toNormalizedString(): string;
}

export class IPv6 implements IP {
    static broadcastAddressFromCIDR(addr: string): IPv6;
    static isIPv6(addr: string): boolean;
    static isValid(addr: string): boolean;
    static isValidCIDR(addr: string): boolean;
    static networkAddressFromCIDR(addr: string): IPv6;
    static parse(addr: string): IPv6;
    static parseCIDR(addr: string): [IPv6, number];
    static subnetMaskFromPrefixLength(prefix: number): IPv6;
    constructor(parts: number[] | Uint8Array, zoneId?: string);
    parts: number[]
    zoneId?: string

    isIPv4MappedAddress(): boolean;
    kind(): 'ipv6';
    match(what: IPv4 | IPv6 | [IPv4 | IPv6, number], bits?: number): boolean;
    prefixLengthFromSubnetMask(): number | null;
    range(): IPv6Range;
    subnetMatch<L extends RangeList<IPv6>, D extends string = 'unicast'>(rangeList: L, defaultName?: D): keyof L | D;
    toByteArray(): number[];
    toFixedLengthString(): string;
    toIPv4Address(): IPv4;
    toNormalizedString(): string;
    toRFC5952String(): string;
}
