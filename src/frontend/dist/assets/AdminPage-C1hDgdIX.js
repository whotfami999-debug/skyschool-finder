var __typeError = (msg) => {
  throw TypeError(msg);
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
var _client, _currentResult, _currentMutation, _mutateOptions, _MutationObserver_instances, updateResult_fn, notify_fn, _a;
import { q as ProtocolError, T as TimeoutWaitingForResponseErrorCode, s as utf8ToBytes, E as ExternalError, t as MissingRootKeyErrorCode, v as Certificate, w as lookupResultToBuffer, R as RequestStatusResponseStatus, U as UnknownError, x as RequestStatusDoneNoReplyErrorCode, y as RejectError, z as CertifiedRejectErrorCode, A as UNREACHABLE_ERROR, I as InputError, D as InvalidReadStateRequestErrorCode, F as ReadRequestType, H as Principal, J as IDL, K as MissingCanisterIdErrorCode, N as HttpAgent, O as encode, Q as QueryResponseStatus, V as UncertifiedRejectErrorCode, W as isV3ResponseBody, Y as isV2ResponseBody, Z as UncertifiedRejectUpdateErrorCode, _ as UnexpectedErrorCode, $ as decode, a0 as Subscribable, a1 as shallowEqualObjects, a2 as hashKey, a3 as getDefaultState, a4 as notifyManager, a5 as useQueryClient, r as reactExports, a6 as noop, a7 as shouldThrowError, a8 as useInternetIdentity, a9 as createActorWithConfig, c as createLucideIcon, j as jsxRuntimeExports, h as cn, aa as Variant, ab as Record, ac as Vec, ad as Opt, ae as Service, af as Func, ag as Nat, ah as Null, ai as Bool, aj as Text, ak as Int, al as Principal$1, b as useComposedRefs, d as composeEventHandlers, am as createSlottable, g as createContextScope, an as buttonVariants, ao as LoaderCircle, X, u as useControllableState, a as Primitive, e as usePrevious, f as useSize, ap as Select, aq as SelectTrigger, ar as SelectValue, as as SelectContent, at as SelectItem, B as Button, au as ue, G as Globe, P as Plane, av as TriangleAlert } from "./index-Ccq2Lbys.js";
import { B as Badge, S as Star } from "./badge-DHEQVSP-.js";
import { u as useQuery } from "./useQuery-CruS7dgp.js";
import { R as Root$1, W as WarningProvider, C as Content, b as Title, D as Description, a as Close, d as createDialogScope, c as Portal, O as Overlay, T as Trigger, I as Input, L as Label } from "./index-D3neWEjU.js";
import { S as Shield } from "./shield-CnMoPoXI.js";
const FIVE_MINUTES_IN_MSEC = 5 * 60 * 1e3;
function defaultStrategy() {
  return chain(conditionalDelay(once(), 1e3), backoff(1e3, 1.2), timeout(FIVE_MINUTES_IN_MSEC));
}
function once() {
  let first = true;
  return async () => {
    if (first) {
      first = false;
      return true;
    }
    return false;
  };
}
function conditionalDelay(condition, timeInMsec) {
  return async (canisterId, requestId, status) => {
    if (await condition(canisterId, requestId, status)) {
      return new Promise((resolve) => setTimeout(resolve, timeInMsec));
    }
  };
}
function timeout(timeInMsec) {
  const end = Date.now() + timeInMsec;
  return async (_canisterId, requestId, status) => {
    if (Date.now() > end) {
      throw ProtocolError.fromCode(new TimeoutWaitingForResponseErrorCode(`Request timed out after ${timeInMsec} msec`, requestId, status));
    }
  };
}
function backoff(startingThrottleInMsec, backoffFactor) {
  let currentThrottling = startingThrottleInMsec;
  return () => new Promise((resolve) => setTimeout(() => {
    currentThrottling *= backoffFactor;
    resolve();
  }, currentThrottling));
}
function chain(...strategies) {
  return async (canisterId, requestId, status) => {
    for (const a of strategies) {
      await a(canisterId, requestId, status);
    }
  };
}
const DEFAULT_POLLING_OPTIONS = {
  preSignReadStateRequest: false
};
function hasProperty(value, property) {
  return Object.prototype.hasOwnProperty.call(value, property);
}
function isObjectWithProperty(value, property) {
  return value !== null && typeof value === "object" && hasProperty(value, property);
}
function hasFunction(value, property) {
  return hasProperty(value, property) && typeof value[property] === "function";
}
function isSignedReadStateRequestWithExpiry(value) {
  return isObjectWithProperty(value, "body") && isObjectWithProperty(value.body, "content") && value.body.content.request_type === ReadRequestType.ReadState && isObjectWithProperty(value.body.content, "ingress_expiry") && typeof value.body.content.ingress_expiry === "object" && value.body.content.ingress_expiry !== null && hasFunction(value.body.content.ingress_expiry, "toHash");
}
async function pollForResponse(agent, canisterId, requestId, options = {}) {
  const path = [utf8ToBytes("request_status"), requestId];
  let state;
  let currentRequest;
  const preSignReadStateRequest = options.preSignReadStateRequest ?? false;
  if (preSignReadStateRequest) {
    currentRequest = await constructRequest({
      paths: [path],
      agent,
      pollingOptions: options
    });
    state = await agent.readState(canisterId, { paths: [path] }, void 0, currentRequest);
  } else {
    state = await agent.readState(canisterId, { paths: [path] });
  }
  if (agent.rootKey == null) {
    throw ExternalError.fromCode(new MissingRootKeyErrorCode());
  }
  const cert = await Certificate.create({
    certificate: state.certificate,
    rootKey: agent.rootKey,
    canisterId,
    blsVerify: options.blsVerify,
    agent
  });
  const maybeBuf = lookupResultToBuffer(cert.lookup_path([...path, utf8ToBytes("status")]));
  let status;
  if (typeof maybeBuf === "undefined") {
    status = RequestStatusResponseStatus.Unknown;
  } else {
    status = new TextDecoder().decode(maybeBuf);
  }
  switch (status) {
    case RequestStatusResponseStatus.Replied: {
      return {
        reply: lookupResultToBuffer(cert.lookup_path([...path, "reply"])),
        certificate: cert
      };
    }
    case RequestStatusResponseStatus.Received:
    case RequestStatusResponseStatus.Unknown:
    case RequestStatusResponseStatus.Processing: {
      const strategy = options.strategy ?? defaultStrategy();
      await strategy(canisterId, requestId, status);
      return pollForResponse(agent, canisterId, requestId, {
        ...options,
        // Pass over either the strategy already provided or the new one created above
        strategy,
        request: currentRequest
      });
    }
    case RequestStatusResponseStatus.Rejected: {
      const rejectCode = new Uint8Array(lookupResultToBuffer(cert.lookup_path([...path, "reject_code"])))[0];
      const rejectMessage = new TextDecoder().decode(lookupResultToBuffer(cert.lookup_path([...path, "reject_message"])));
      const errorCodeBuf = lookupResultToBuffer(cert.lookup_path([...path, "error_code"]));
      const errorCode = errorCodeBuf ? new TextDecoder().decode(errorCodeBuf) : void 0;
      throw RejectError.fromCode(new CertifiedRejectErrorCode(requestId, rejectCode, rejectMessage, errorCode));
    }
    case RequestStatusResponseStatus.Done:
      throw UnknownError.fromCode(new RequestStatusDoneNoReplyErrorCode(requestId));
  }
  throw UNREACHABLE_ERROR;
}
async function constructRequest(options) {
  var _a2;
  const { paths, agent, pollingOptions } = options;
  if (pollingOptions.request && isSignedReadStateRequestWithExpiry(pollingOptions.request)) {
    return pollingOptions.request;
  }
  const request = await ((_a2 = agent.createReadStateRequest) == null ? void 0 : _a2.call(agent, {
    paths
  }, void 0));
  if (!isSignedReadStateRequestWithExpiry(request)) {
    throw InputError.fromCode(new InvalidReadStateRequestErrorCode(request));
  }
  return request;
}
const metadataSymbol = Symbol.for("ic-agent-metadata");
class Actor {
  /**
   * Get the Agent class this Actor would call, or undefined if the Actor would use
   * the default agent (global.ic.agent).
   * @param actor The actor to get the agent of.
   */
  static agentOf(actor) {
    return actor[metadataSymbol].config.agent;
  }
  /**
   * Get the interface of an actor, in the form of an instance of a Service.
   * @param actor The actor to get the interface of.
   */
  static interfaceOf(actor) {
    return actor[metadataSymbol].service;
  }
  static canisterIdOf(actor) {
    return Principal.from(actor[metadataSymbol].config.canisterId);
  }
  static createActorClass(interfaceFactory, options) {
    const service = interfaceFactory({ IDL });
    class CanisterActor extends Actor {
      constructor(config) {
        if (!config.canisterId) {
          throw InputError.fromCode(new MissingCanisterIdErrorCode(config.canisterId));
        }
        const canisterId = typeof config.canisterId === "string" ? Principal.fromText(config.canisterId) : config.canisterId;
        super({
          config: {
            ...DEFAULT_ACTOR_CONFIG,
            ...config,
            canisterId
          },
          service
        });
        for (const [methodName, func] of service._fields) {
          if (options == null ? void 0 : options.httpDetails) {
            func.annotations.push(ACTOR_METHOD_WITH_HTTP_DETAILS);
          }
          if (options == null ? void 0 : options.certificate) {
            func.annotations.push(ACTOR_METHOD_WITH_CERTIFICATE);
          }
          this[methodName] = _createActorMethod(this, methodName, func, config.blsVerify);
        }
      }
    }
    return CanisterActor;
  }
  /**
   * Creates an actor with the given interface factory and configuration.
   *
   * The [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package can be used to generate the interface factory for your canister.
   * @param interfaceFactory - the interface factory for the actor, typically generated by the [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package
   * @param configuration - the configuration for the actor
   * @returns an actor with the given interface factory and configuration
   * @example
   * Using the interface factory generated by the [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package:
   * ```ts
   * import { Actor, HttpAgent } from '@icp-sdk/core/agent';
   * import { Principal } from '@icp-sdk/core/principal';
   * import { idlFactory } from './api/declarations/hello-world.did';
   *
   * const canisterId = Principal.fromText('rrkah-fqaaa-aaaaa-aaaaq-cai');
   *
   * const agent = await HttpAgent.create({
   *   host: 'https://icp-api.io',
   * });
   *
   * const actor = Actor.createActor(idlFactory, {
   *   agent,
   *   canisterId,
   * });
   *
   * const response = await actor.greet('world');
   * console.log(response);
   * ```
   * @example
   * Using the `createActor` wrapper function generated by the [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package:
   * ```ts
   * import { HttpAgent } from '@icp-sdk/core/agent';
   * import { Principal } from '@icp-sdk/core/principal';
   * import { createActor } from './api/hello-world';
   *
   * const canisterId = Principal.fromText('rrkah-fqaaa-aaaaa-aaaaq-cai');
   *
   * const agent = await HttpAgent.create({
   *   host: 'https://icp-api.io',
   * });
   *
   * const actor = createActor(canisterId, {
   *   agent,
   * });
   *
   * const response = await actor.greet('world');
   * console.log(response);
   * ```
   */
  static createActor(interfaceFactory, configuration) {
    if (!configuration.canisterId) {
      throw InputError.fromCode(new MissingCanisterIdErrorCode(configuration.canisterId));
    }
    return new (this.createActorClass(interfaceFactory))(configuration);
  }
  /**
   * Returns an actor with methods that return the http response details along with the result
   * @param interfaceFactory - the interface factory for the actor
   * @param configuration - the configuration for the actor
   * @deprecated - use createActor with actorClassOptions instead
   */
  static createActorWithHttpDetails(interfaceFactory, configuration) {
    return new (this.createActorClass(interfaceFactory, { httpDetails: true }))(configuration);
  }
  /**
   * Returns an actor with methods that return the http response details along with the result
   * @param interfaceFactory - the interface factory for the actor
   * @param configuration - the configuration for the actor
   * @param actorClassOptions - options for the actor class extended details to return with the result
   */
  static createActorWithExtendedDetails(interfaceFactory, configuration, actorClassOptions = {
    httpDetails: true,
    certificate: true
  }) {
    return new (this.createActorClass(interfaceFactory, actorClassOptions))(configuration);
  }
  constructor(metadata) {
    this[metadataSymbol] = Object.freeze(metadata);
  }
}
function decodeReturnValue(types, msg) {
  const returnValues = decode(types, msg);
  switch (returnValues.length) {
    case 0:
      return void 0;
    case 1:
      return returnValues[0];
    default:
      return returnValues;
  }
}
const DEFAULT_ACTOR_CONFIG = {
  pollingOptions: DEFAULT_POLLING_OPTIONS
};
const ACTOR_METHOD_WITH_HTTP_DETAILS = "http-details";
const ACTOR_METHOD_WITH_CERTIFICATE = "certificate";
function _createActorMethod(actor, methodName, func, blsVerify) {
  let caller;
  if (func.annotations.includes("query") || func.annotations.includes("composite_query")) {
    caller = async (options, ...args) => {
      var _a2, _b;
      options = {
        ...options,
        ...(_b = (_a2 = actor[metadataSymbol].config).queryTransform) == null ? void 0 : _b.call(_a2, methodName, args, {
          ...actor[metadataSymbol].config,
          ...options
        })
      };
      const agent = options.agent || actor[metadataSymbol].config.agent || new HttpAgent();
      const cid = Principal.from(options.canisterId || actor[metadataSymbol].config.canisterId);
      const arg = encode(func.argTypes, args);
      const result = await agent.query(cid, {
        methodName,
        arg,
        effectiveCanisterId: options.effectiveCanisterId
      });
      const httpDetails = {
        ...result.httpDetails,
        requestDetails: result.requestDetails
      };
      switch (result.status) {
        case QueryResponseStatus.Rejected: {
          const uncertifiedRejectErrorCode = new UncertifiedRejectErrorCode(result.requestId, result.reject_code, result.reject_message, result.error_code, result.signatures);
          uncertifiedRejectErrorCode.callContext = {
            canisterId: cid,
            methodName,
            httpDetails
          };
          throw RejectError.fromCode(uncertifiedRejectErrorCode);
        }
        case QueryResponseStatus.Replied:
          return func.annotations.includes(ACTOR_METHOD_WITH_HTTP_DETAILS) ? {
            httpDetails,
            result: decodeReturnValue(func.retTypes, result.reply.arg)
          } : decodeReturnValue(func.retTypes, result.reply.arg);
      }
    };
  } else {
    caller = async (options, ...args) => {
      var _a2, _b;
      options = {
        ...options,
        ...(_b = (_a2 = actor[metadataSymbol].config).callTransform) == null ? void 0 : _b.call(_a2, methodName, args, {
          ...actor[metadataSymbol].config,
          ...options
        })
      };
      const agent = options.agent || actor[metadataSymbol].config.agent || HttpAgent.createSync();
      const { canisterId, effectiveCanisterId, pollingOptions } = {
        ...DEFAULT_ACTOR_CONFIG,
        ...actor[metadataSymbol].config,
        ...options
      };
      const cid = Principal.from(canisterId);
      const ecid = effectiveCanisterId !== void 0 ? Principal.from(effectiveCanisterId) : cid;
      const arg = encode(func.argTypes, args);
      const { requestId, response, requestDetails } = await agent.call(cid, {
        methodName,
        arg,
        effectiveCanisterId: ecid,
        nonce: options.nonce
      });
      let reply;
      let certificate;
      if (isV3ResponseBody(response.body)) {
        if (agent.rootKey == null) {
          throw ExternalError.fromCode(new MissingRootKeyErrorCode());
        }
        const cert = response.body.certificate;
        certificate = await Certificate.create({
          certificate: cert,
          rootKey: agent.rootKey,
          canisterId: ecid,
          blsVerify,
          agent
        });
        const path = [utf8ToBytes("request_status"), requestId];
        const status = new TextDecoder().decode(lookupResultToBuffer(certificate.lookup_path([...path, "status"])));
        switch (status) {
          case "replied":
            reply = lookupResultToBuffer(certificate.lookup_path([...path, "reply"]));
            break;
          case "rejected": {
            const rejectCode = new Uint8Array(lookupResultToBuffer(certificate.lookup_path([...path, "reject_code"])))[0];
            const rejectMessage = new TextDecoder().decode(lookupResultToBuffer(certificate.lookup_path([...path, "reject_message"])));
            const error_code_buf = lookupResultToBuffer(certificate.lookup_path([...path, "error_code"]));
            const error_code = error_code_buf ? new TextDecoder().decode(error_code_buf) : void 0;
            const certifiedRejectErrorCode = new CertifiedRejectErrorCode(requestId, rejectCode, rejectMessage, error_code);
            certifiedRejectErrorCode.callContext = {
              canisterId: cid,
              methodName,
              httpDetails: response
            };
            throw RejectError.fromCode(certifiedRejectErrorCode);
          }
        }
      } else if (isV2ResponseBody(response.body)) {
        const { reject_code, reject_message, error_code } = response.body;
        const errorCode = new UncertifiedRejectUpdateErrorCode(requestId, reject_code, reject_message, error_code);
        errorCode.callContext = {
          canisterId: cid,
          methodName,
          httpDetails: response
        };
        throw RejectError.fromCode(errorCode);
      }
      if (response.status === 202) {
        const pollOptions = {
          ...pollingOptions,
          blsVerify
        };
        const response2 = await pollForResponse(agent, ecid, requestId, pollOptions);
        certificate = response2.certificate;
        reply = response2.reply;
      }
      const shouldIncludeHttpDetails = func.annotations.includes(ACTOR_METHOD_WITH_HTTP_DETAILS);
      const shouldIncludeCertificate = func.annotations.includes(ACTOR_METHOD_WITH_CERTIFICATE);
      const httpDetails = { ...response, requestDetails };
      if (reply !== void 0) {
        if (shouldIncludeHttpDetails && shouldIncludeCertificate) {
          return {
            httpDetails,
            certificate,
            result: decodeReturnValue(func.retTypes, reply)
          };
        } else if (shouldIncludeCertificate) {
          return {
            certificate,
            result: decodeReturnValue(func.retTypes, reply)
          };
        } else if (shouldIncludeHttpDetails) {
          return {
            httpDetails,
            result: decodeReturnValue(func.retTypes, reply)
          };
        }
        return decodeReturnValue(func.retTypes, reply);
      } else {
        const errorCode = new UnexpectedErrorCode(`Call was returned undefined. We cannot determine if the call was successful or not. Return types: [${func.retTypes.map((t) => t.display()).join(",")}].`);
        errorCode.callContext = {
          canisterId: cid,
          methodName,
          httpDetails
        };
        throw UnknownError.fromCode(errorCode);
      }
    };
  }
  const handler = (...args) => caller({}, ...args);
  handler.withOptions = (options) => (...args) => caller(options, ...args);
  return handler;
}
var MutationObserver = (_a = class extends Subscribable {
  constructor(client, options) {
    super();
    __privateAdd(this, _MutationObserver_instances);
    __privateAdd(this, _client);
    __privateAdd(this, _currentResult);
    __privateAdd(this, _currentMutation);
    __privateAdd(this, _mutateOptions);
    __privateSet(this, _client, client);
    this.setOptions(options);
    this.bindMethods();
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
  }
  bindMethods() {
    this.mutate = this.mutate.bind(this);
    this.reset = this.reset.bind(this);
  }
  setOptions(options) {
    var _a2;
    const prevOptions = this.options;
    this.options = __privateGet(this, _client).defaultMutationOptions(options);
    if (!shallowEqualObjects(this.options, prevOptions)) {
      __privateGet(this, _client).getMutationCache().notify({
        type: "observerOptionsUpdated",
        mutation: __privateGet(this, _currentMutation),
        observer: this
      });
    }
    if ((prevOptions == null ? void 0 : prevOptions.mutationKey) && this.options.mutationKey && hashKey(prevOptions.mutationKey) !== hashKey(this.options.mutationKey)) {
      this.reset();
    } else if (((_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.state.status) === "pending") {
      __privateGet(this, _currentMutation).setOptions(this.options);
    }
  }
  onUnsubscribe() {
    var _a2;
    if (!this.hasListeners()) {
      (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    }
  }
  onMutationUpdate(action) {
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    __privateMethod(this, _MutationObserver_instances, notify_fn).call(this, action);
  }
  getCurrentResult() {
    return __privateGet(this, _currentResult);
  }
  reset() {
    var _a2;
    (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    __privateSet(this, _currentMutation, void 0);
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    __privateMethod(this, _MutationObserver_instances, notify_fn).call(this);
  }
  mutate(variables, options) {
    var _a2;
    __privateSet(this, _mutateOptions, options);
    (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    __privateSet(this, _currentMutation, __privateGet(this, _client).getMutationCache().build(__privateGet(this, _client), this.options));
    __privateGet(this, _currentMutation).addObserver(this);
    return __privateGet(this, _currentMutation).execute(variables);
  }
}, _client = new WeakMap(), _currentResult = new WeakMap(), _currentMutation = new WeakMap(), _mutateOptions = new WeakMap(), _MutationObserver_instances = new WeakSet(), updateResult_fn = function() {
  var _a2;
  const state = ((_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.state) ?? getDefaultState();
  __privateSet(this, _currentResult, {
    ...state,
    isPending: state.status === "pending",
    isSuccess: state.status === "success",
    isError: state.status === "error",
    isIdle: state.status === "idle",
    mutate: this.mutate,
    reset: this.reset
  });
}, notify_fn = function(action) {
  notifyManager.batch(() => {
    var _a2, _b, _c, _d, _e, _f, _g, _h;
    if (__privateGet(this, _mutateOptions) && this.hasListeners()) {
      const variables = __privateGet(this, _currentResult).variables;
      const onMutateResult = __privateGet(this, _currentResult).context;
      const context = {
        client: __privateGet(this, _client),
        meta: this.options.meta,
        mutationKey: this.options.mutationKey
      };
      if ((action == null ? void 0 : action.type) === "success") {
        try {
          (_b = (_a2 = __privateGet(this, _mutateOptions)).onSuccess) == null ? void 0 : _b.call(
            _a2,
            action.data,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
        try {
          (_d = (_c = __privateGet(this, _mutateOptions)).onSettled) == null ? void 0 : _d.call(
            _c,
            action.data,
            null,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
      } else if ((action == null ? void 0 : action.type) === "error") {
        try {
          (_f = (_e = __privateGet(this, _mutateOptions)).onError) == null ? void 0 : _f.call(
            _e,
            action.error,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
        try {
          (_h = (_g = __privateGet(this, _mutateOptions)).onSettled) == null ? void 0 : _h.call(
            _g,
            void 0,
            action.error,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
      }
    }
    this.listeners.forEach((listener) => {
      listener(__privateGet(this, _currentResult));
    });
  });
}, _a);
function useMutation(options, queryClient) {
  const client = useQueryClient();
  const [observer] = reactExports.useState(
    () => new MutationObserver(
      client,
      options
    )
  );
  reactExports.useEffect(() => {
    observer.setOptions(options);
  }, [observer, options]);
  const result = reactExports.useSyncExternalStore(
    reactExports.useCallback(
      (onStoreChange) => observer.subscribe(notifyManager.batchCalls(onStoreChange)),
      [observer]
    ),
    () => observer.getCurrentResult(),
    () => observer.getCurrentResult()
  );
  const mutate = reactExports.useCallback(
    (variables, mutateOptions) => {
      observer.mutate(variables, mutateOptions).catch(noop);
    },
    [observer]
  );
  if (result.error && shouldThrowError(observer.options.throwOnError, [result.error])) {
    throw result.error;
  }
  return { ...result, mutate, mutateAsync: result.mutate };
}
function hasAccessControl(actor) {
  return typeof actor === "object" && actor !== null && "_initializeAccessControl" in actor;
}
const ACTOR_QUERY_KEY = "actor";
function useActor(createActor2) {
  const { identity, isAuthenticated } = useInternetIdentity();
  const queryClient = useQueryClient();
  const actorQuery = useQuery({
    queryKey: [ACTOR_QUERY_KEY, identity == null ? void 0 : identity.getPrincipal().toString()],
    queryFn: async () => {
      if (!isAuthenticated) {
        return await createActorWithConfig(createActor2);
      }
      const actorOptions = {
        agentOptions: {
          identity
        }
      };
      const actor = await createActorWithConfig(createActor2, actorOptions);
      if (hasAccessControl(actor)) {
        await actor._initializeAccessControl();
      }
      return actor;
    },
    // Only refetch when identity changes
    staleTime: Number.POSITIVE_INFINITY,
    // This will cause the actor to be recreated when the identity changes
    enabled: true
  });
  reactExports.useEffect(() => {
    if (actorQuery.data) {
      queryClient.invalidateQueries({
        predicate: (query) => {
          return !query.queryKey.includes(ACTOR_QUERY_KEY);
        }
      });
      queryClient.refetchQueries({
        predicate: (query) => {
          return !query.queryKey.includes(ACTOR_QUERY_KEY);
        }
      });
    }
  }, [actorQuery.data, queryClient]);
  return {
    actor: actorQuery.data || null,
    isFetching: actorQuery.isFetching
  };
}
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$6 = [
  ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
  ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
  ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
];
const Database = createLucideIcon("database", __iconNode$6);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  ["path", { d: "m10 17 5-5-5-5", key: "1bsop3" }],
  ["path", { d: "M15 12H3", key: "6jk70r" }],
  ["path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4", key: "u53s6r" }]
];
const LogIn = createLucideIcon("log-in", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
];
const LogOut = createLucideIcon("log-out", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [["path", { d: "M5 12h14", key: "1ays0h" }]];
const Minus = createLucideIcon("minus", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ]
];
const Pen = createLucideIcon("pen", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
];
const Trash2 = createLucideIcon("trash-2", __iconNode);
function Skeleton({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "skeleton",
      className: cn("bg-accent animate-pulse rounded-md", className),
      ...props
    }
  );
}
const ProgramType$1 = Variant({
  "CPL": Null,
  "PPL": Null,
  "NightRating": Null,
  "ATPL": Null,
  "InstrumentRating": Null,
  "Modular": Null,
  "MultiEngine": Null,
  "Integrated": Null
});
const Program = Record({
  "programType": ProgramType$1,
  "durationWeeks": Nat,
  "costUsd": Nat
});
const CertificationType$1 = Variant({
  "FAA": Null,
  "Both": Null,
  "EASA": Null
});
const FinancingOption = Record({
  "description": Text,
  "available": Bool
});
const CreateSchoolInput = Record({
  "reviewHighlights": Vec(Text),
  "country": Text,
  "foundedYear": Nat,
  "name": Text,
  "aircraftTypes": Vec(Text),
  "programs": Vec(Program),
  "certification": CertificationType$1,
  "efficiencyRating": Nat,
  "contactEmail": Text,
  "financing": FinancingOption,
  "fleetSize": Nat,
  "contactPhone": Text
});
const SchoolId = Nat;
const UserRole = Variant({
  "admin": Null,
  "user": Null,
  "guest": Null
});
const Timestamp = Int;
const School = Record({
  "id": SchoolId,
  "reviewHighlights": Vec(Text),
  "country": Text,
  "foundedYear": Nat,
  "name": Text,
  "createdAt": Timestamp,
  "aircraftTypes": Vec(Text),
  "updatedAt": Timestamp,
  "programs": Vec(Program),
  "certification": CertificationType$1,
  "efficiencyRating": Nat,
  "contactEmail": Text,
  "financing": FinancingOption,
  "fleetSize": Nat,
  "contactPhone": Text
});
const SearchFilter = Record({
  "maxCostUsd": Opt(Nat),
  "countries": Opt(Vec(Text)),
  "financingAvailable": Opt(Bool),
  "minEfficiencyRating": Opt(Nat),
  "minCostUsd": Opt(Nat),
  "programTypes": Opt(Vec(ProgramType$1)),
  "nameSearch": Opt(Text)
});
const PaginatedResult = Record({
  "total": Nat,
  "page": Nat,
  "pageSize": Nat,
  "schools": Vec(School)
});
const UpdateSchoolInput = Record({
  "reviewHighlights": Opt(Vec(Text)),
  "country": Opt(Text),
  "foundedYear": Opt(Nat),
  "name": Opt(Text),
  "aircraftTypes": Opt(Vec(Text)),
  "programs": Opt(Vec(Program)),
  "certification": Opt(CertificationType$1),
  "efficiencyRating": Opt(Nat),
  "contactEmail": Opt(Text),
  "financing": Opt(FinancingOption),
  "fleetSize": Opt(Nat),
  "contactPhone": Opt(Text)
});
Service({
  "_initializeAccessControl": Func([], [], []),
  "addSchool": Func([CreateSchoolInput], [SchoolId], []),
  "assignCallerUserRole": Func([Principal$1, UserRole], [], []),
  "deleteSchool": Func([SchoolId], [], []),
  "getCallerUserRole": Func([], [UserRole], ["query"]),
  "getSchool": Func([SchoolId], [Opt(School)], ["query"]),
  "isCallerAdmin": Func([], [Bool], ["query"]),
  "listSchools": Func(
    [SearchFilter, Nat, Nat],
    [PaginatedResult],
    ["query"]
  ),
  "seedSchools": Func([], [], []),
  "updateSchool": Func([SchoolId, UpdateSchoolInput], [], [])
});
const idlFactory = ({ IDL: IDL2 }) => {
  const ProgramType2 = IDL2.Variant({
    "CPL": IDL2.Null,
    "PPL": IDL2.Null,
    "NightRating": IDL2.Null,
    "ATPL": IDL2.Null,
    "InstrumentRating": IDL2.Null,
    "Modular": IDL2.Null,
    "MultiEngine": IDL2.Null,
    "Integrated": IDL2.Null
  });
  const Program2 = IDL2.Record({
    "programType": ProgramType2,
    "durationWeeks": IDL2.Nat,
    "costUsd": IDL2.Nat
  });
  const CertificationType2 = IDL2.Variant({
    "FAA": IDL2.Null,
    "Both": IDL2.Null,
    "EASA": IDL2.Null
  });
  const FinancingOption2 = IDL2.Record({
    "description": IDL2.Text,
    "available": IDL2.Bool
  });
  const CreateSchoolInput2 = IDL2.Record({
    "reviewHighlights": IDL2.Vec(IDL2.Text),
    "country": IDL2.Text,
    "foundedYear": IDL2.Nat,
    "name": IDL2.Text,
    "aircraftTypes": IDL2.Vec(IDL2.Text),
    "programs": IDL2.Vec(Program2),
    "certification": CertificationType2,
    "efficiencyRating": IDL2.Nat,
    "contactEmail": IDL2.Text,
    "financing": FinancingOption2,
    "fleetSize": IDL2.Nat,
    "contactPhone": IDL2.Text
  });
  const SchoolId2 = IDL2.Nat;
  const UserRole2 = IDL2.Variant({
    "admin": IDL2.Null,
    "user": IDL2.Null,
    "guest": IDL2.Null
  });
  const Timestamp2 = IDL2.Int;
  const School2 = IDL2.Record({
    "id": SchoolId2,
    "reviewHighlights": IDL2.Vec(IDL2.Text),
    "country": IDL2.Text,
    "foundedYear": IDL2.Nat,
    "name": IDL2.Text,
    "createdAt": Timestamp2,
    "aircraftTypes": IDL2.Vec(IDL2.Text),
    "updatedAt": Timestamp2,
    "programs": IDL2.Vec(Program2),
    "certification": CertificationType2,
    "efficiencyRating": IDL2.Nat,
    "contactEmail": IDL2.Text,
    "financing": FinancingOption2,
    "fleetSize": IDL2.Nat,
    "contactPhone": IDL2.Text
  });
  const SearchFilter2 = IDL2.Record({
    "maxCostUsd": IDL2.Opt(IDL2.Nat),
    "countries": IDL2.Opt(IDL2.Vec(IDL2.Text)),
    "financingAvailable": IDL2.Opt(IDL2.Bool),
    "minEfficiencyRating": IDL2.Opt(IDL2.Nat),
    "minCostUsd": IDL2.Opt(IDL2.Nat),
    "programTypes": IDL2.Opt(IDL2.Vec(ProgramType2)),
    "nameSearch": IDL2.Opt(IDL2.Text)
  });
  const PaginatedResult2 = IDL2.Record({
    "total": IDL2.Nat,
    "page": IDL2.Nat,
    "pageSize": IDL2.Nat,
    "schools": IDL2.Vec(School2)
  });
  const UpdateSchoolInput2 = IDL2.Record({
    "reviewHighlights": IDL2.Opt(IDL2.Vec(IDL2.Text)),
    "country": IDL2.Opt(IDL2.Text),
    "foundedYear": IDL2.Opt(IDL2.Nat),
    "name": IDL2.Opt(IDL2.Text),
    "aircraftTypes": IDL2.Opt(IDL2.Vec(IDL2.Text)),
    "programs": IDL2.Opt(IDL2.Vec(Program2)),
    "certification": IDL2.Opt(CertificationType2),
    "efficiencyRating": IDL2.Opt(IDL2.Nat),
    "contactEmail": IDL2.Opt(IDL2.Text),
    "financing": IDL2.Opt(FinancingOption2),
    "fleetSize": IDL2.Opt(IDL2.Nat),
    "contactPhone": IDL2.Opt(IDL2.Text)
  });
  return IDL2.Service({
    "_initializeAccessControl": IDL2.Func([], [], []),
    "addSchool": IDL2.Func([CreateSchoolInput2], [SchoolId2], []),
    "assignCallerUserRole": IDL2.Func([IDL2.Principal, UserRole2], [], []),
    "deleteSchool": IDL2.Func([SchoolId2], [], []),
    "getCallerUserRole": IDL2.Func([], [UserRole2], ["query"]),
    "getSchool": IDL2.Func([SchoolId2], [IDL2.Opt(School2)], ["query"]),
    "isCallerAdmin": IDL2.Func([], [IDL2.Bool], ["query"]),
    "listSchools": IDL2.Func(
      [SearchFilter2, IDL2.Nat, IDL2.Nat],
      [PaginatedResult2],
      ["query"]
    ),
    "seedSchools": IDL2.Func([], [], []),
    "updateSchool": IDL2.Func([SchoolId2, UpdateSchoolInput2], [], [])
  });
};
function candid_some(value) {
  return [
    value
  ];
}
function candid_none() {
  return [];
}
var CertificationType = /* @__PURE__ */ ((CertificationType2) => {
  CertificationType2["FAA"] = "FAA";
  CertificationType2["Both"] = "Both";
  CertificationType2["EASA"] = "EASA";
  return CertificationType2;
})(CertificationType || {});
var ProgramType = /* @__PURE__ */ ((ProgramType2) => {
  ProgramType2["CPL"] = "CPL";
  ProgramType2["PPL"] = "PPL";
  ProgramType2["NightRating"] = "NightRating";
  ProgramType2["ATPL"] = "ATPL";
  ProgramType2["InstrumentRating"] = "InstrumentRating";
  ProgramType2["Modular"] = "Modular";
  ProgramType2["MultiEngine"] = "MultiEngine";
  ProgramType2["Integrated"] = "Integrated";
  return ProgramType2;
})(ProgramType || {});
class Backend {
  constructor(actor, _uploadFile, _downloadFile, processError) {
    this.actor = actor;
    this._uploadFile = _uploadFile;
    this._downloadFile = _downloadFile;
    this.processError = processError;
  }
  async _initializeAccessControl() {
    if (this.processError) {
      try {
        const result = await this.actor._initializeAccessControl();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor._initializeAccessControl();
      return result;
    }
  }
  async addSchool(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.addSchool(to_candid_CreateSchoolInput_n1(this._uploadFile, this._downloadFile, arg0));
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.addSchool(to_candid_CreateSchoolInput_n1(this._uploadFile, this._downloadFile, arg0));
      return result;
    }
  }
  async assignCallerUserRole(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.assignCallerUserRole(arg0, to_candid_UserRole_n10(this._uploadFile, this._downloadFile, arg1));
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.assignCallerUserRole(arg0, to_candid_UserRole_n10(this._uploadFile, this._downloadFile, arg1));
      return result;
    }
  }
  async deleteSchool(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteSchool(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteSchool(arg0);
      return result;
    }
  }
  async getCallerUserRole() {
    if (this.processError) {
      try {
        const result = await this.actor.getCallerUserRole();
        return from_candid_UserRole_n12(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getCallerUserRole();
      return from_candid_UserRole_n12(this._uploadFile, this._downloadFile, result);
    }
  }
  async getSchool(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getSchool(arg0);
        return from_candid_opt_n14(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getSchool(arg0);
      return from_candid_opt_n14(this._uploadFile, this._downloadFile, result);
    }
  }
  async isCallerAdmin() {
    if (this.processError) {
      try {
        const result = await this.actor.isCallerAdmin();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.isCallerAdmin();
      return result;
    }
  }
  async listSchools(arg0, arg1, arg2) {
    if (this.processError) {
      try {
        const result = await this.actor.listSchools(to_candid_SearchFilter_n24(this._uploadFile, this._downloadFile, arg0), arg1, arg2);
        return from_candid_PaginatedResult_n27(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listSchools(to_candid_SearchFilter_n24(this._uploadFile, this._downloadFile, arg0), arg1, arg2);
      return from_candid_PaginatedResult_n27(this._uploadFile, this._downloadFile, result);
    }
  }
  async seedSchools() {
    if (this.processError) {
      try {
        const result = await this.actor.seedSchools();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.seedSchools();
      return result;
    }
  }
  async updateSchool(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.updateSchool(arg0, to_candid_UpdateSchoolInput_n30(this._uploadFile, this._downloadFile, arg1));
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateSchool(arg0, to_candid_UpdateSchoolInput_n30(this._uploadFile, this._downloadFile, arg1));
      return result;
    }
  }
}
function from_candid_CertificationType_n22(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n23(_uploadFile, _downloadFile, value);
}
function from_candid_PaginatedResult_n27(_uploadFile, _downloadFile, value) {
  return from_candid_record_n28(_uploadFile, _downloadFile, value);
}
function from_candid_ProgramType_n20(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n21(_uploadFile, _downloadFile, value);
}
function from_candid_Program_n18(_uploadFile, _downloadFile, value) {
  return from_candid_record_n19(_uploadFile, _downloadFile, value);
}
function from_candid_School_n15(_uploadFile, _downloadFile, value) {
  return from_candid_record_n16(_uploadFile, _downloadFile, value);
}
function from_candid_UserRole_n12(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n13(_uploadFile, _downloadFile, value);
}
function from_candid_opt_n14(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_School_n15(_uploadFile, _downloadFile, value[0]);
}
function from_candid_record_n16(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    reviewHighlights: value.reviewHighlights,
    country: value.country,
    foundedYear: value.foundedYear,
    name: value.name,
    createdAt: value.createdAt,
    aircraftTypes: value.aircraftTypes,
    updatedAt: value.updatedAt,
    programs: from_candid_vec_n17(_uploadFile, _downloadFile, value.programs),
    certification: from_candid_CertificationType_n22(_uploadFile, _downloadFile, value.certification),
    efficiencyRating: value.efficiencyRating,
    contactEmail: value.contactEmail,
    financing: value.financing,
    fleetSize: value.fleetSize,
    contactPhone: value.contactPhone
  };
}
function from_candid_record_n19(_uploadFile, _downloadFile, value) {
  return {
    programType: from_candid_ProgramType_n20(_uploadFile, _downloadFile, value.programType),
    durationWeeks: value.durationWeeks,
    costUsd: value.costUsd
  };
}
function from_candid_record_n28(_uploadFile, _downloadFile, value) {
  return {
    total: value.total,
    page: value.page,
    pageSize: value.pageSize,
    schools: from_candid_vec_n29(_uploadFile, _downloadFile, value.schools)
  };
}
function from_candid_variant_n13(_uploadFile, _downloadFile, value) {
  return "admin" in value ? "admin" : "user" in value ? "user" : "guest" in value ? "guest" : value;
}
function from_candid_variant_n21(_uploadFile, _downloadFile, value) {
  return "CPL" in value ? "CPL" : "PPL" in value ? "PPL" : "NightRating" in value ? "NightRating" : "ATPL" in value ? "ATPL" : "InstrumentRating" in value ? "InstrumentRating" : "Modular" in value ? "Modular" : "MultiEngine" in value ? "MultiEngine" : "Integrated" in value ? "Integrated" : value;
}
function from_candid_variant_n23(_uploadFile, _downloadFile, value) {
  return "FAA" in value ? "FAA" : "Both" in value ? "Both" : "EASA" in value ? "EASA" : value;
}
function from_candid_vec_n17(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_Program_n18(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n29(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_School_n15(_uploadFile, _downloadFile, x));
}
function to_candid_CertificationType_n8(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n9(_uploadFile, _downloadFile, value);
}
function to_candid_CreateSchoolInput_n1(_uploadFile, _downloadFile, value) {
  return to_candid_record_n2(_uploadFile, _downloadFile, value);
}
function to_candid_ProgramType_n6(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n7(_uploadFile, _downloadFile, value);
}
function to_candid_Program_n4(_uploadFile, _downloadFile, value) {
  return to_candid_record_n5(_uploadFile, _downloadFile, value);
}
function to_candid_SearchFilter_n24(_uploadFile, _downloadFile, value) {
  return to_candid_record_n25(_uploadFile, _downloadFile, value);
}
function to_candid_UpdateSchoolInput_n30(_uploadFile, _downloadFile, value) {
  return to_candid_record_n31(_uploadFile, _downloadFile, value);
}
function to_candid_UserRole_n10(_uploadFile, _downloadFile, value) {
  return to_candid_variant_n11(_uploadFile, _downloadFile, value);
}
function to_candid_record_n2(_uploadFile, _downloadFile, value) {
  return {
    reviewHighlights: value.reviewHighlights,
    country: value.country,
    foundedYear: value.foundedYear,
    name: value.name,
    aircraftTypes: value.aircraftTypes,
    programs: to_candid_vec_n3(_uploadFile, _downloadFile, value.programs),
    certification: to_candid_CertificationType_n8(_uploadFile, _downloadFile, value.certification),
    efficiencyRating: value.efficiencyRating,
    contactEmail: value.contactEmail,
    financing: value.financing,
    fleetSize: value.fleetSize,
    contactPhone: value.contactPhone
  };
}
function to_candid_record_n25(_uploadFile, _downloadFile, value) {
  return {
    maxCostUsd: value.maxCostUsd ? candid_some(value.maxCostUsd) : candid_none(),
    countries: value.countries ? candid_some(value.countries) : candid_none(),
    financingAvailable: value.financingAvailable ? candid_some(value.financingAvailable) : candid_none(),
    minEfficiencyRating: value.minEfficiencyRating ? candid_some(value.minEfficiencyRating) : candid_none(),
    minCostUsd: value.minCostUsd ? candid_some(value.minCostUsd) : candid_none(),
    programTypes: value.programTypes ? candid_some(to_candid_vec_n26(_uploadFile, _downloadFile, value.programTypes)) : candid_none(),
    nameSearch: value.nameSearch ? candid_some(value.nameSearch) : candid_none()
  };
}
function to_candid_record_n31(_uploadFile, _downloadFile, value) {
  return {
    reviewHighlights: value.reviewHighlights ? candid_some(value.reviewHighlights) : candid_none(),
    country: value.country ? candid_some(value.country) : candid_none(),
    foundedYear: value.foundedYear ? candid_some(value.foundedYear) : candid_none(),
    name: value.name ? candid_some(value.name) : candid_none(),
    aircraftTypes: value.aircraftTypes ? candid_some(value.aircraftTypes) : candid_none(),
    programs: value.programs ? candid_some(to_candid_vec_n3(_uploadFile, _downloadFile, value.programs)) : candid_none(),
    certification: value.certification ? candid_some(to_candid_CertificationType_n8(_uploadFile, _downloadFile, value.certification)) : candid_none(),
    efficiencyRating: value.efficiencyRating ? candid_some(value.efficiencyRating) : candid_none(),
    contactEmail: value.contactEmail ? candid_some(value.contactEmail) : candid_none(),
    financing: value.financing ? candid_some(value.financing) : candid_none(),
    fleetSize: value.fleetSize ? candid_some(value.fleetSize) : candid_none(),
    contactPhone: value.contactPhone ? candid_some(value.contactPhone) : candid_none()
  };
}
function to_candid_record_n5(_uploadFile, _downloadFile, value) {
  return {
    programType: to_candid_ProgramType_n6(_uploadFile, _downloadFile, value.programType),
    durationWeeks: value.durationWeeks,
    costUsd: value.costUsd
  };
}
function to_candid_variant_n11(_uploadFile, _downloadFile, value) {
  return value == "admin" ? {
    admin: null
  } : value == "user" ? {
    user: null
  } : value == "guest" ? {
    guest: null
  } : value;
}
function to_candid_variant_n7(_uploadFile, _downloadFile, value) {
  return value == "CPL" ? {
    CPL: null
  } : value == "PPL" ? {
    PPL: null
  } : value == "NightRating" ? {
    NightRating: null
  } : value == "ATPL" ? {
    ATPL: null
  } : value == "InstrumentRating" ? {
    InstrumentRating: null
  } : value == "Modular" ? {
    Modular: null
  } : value == "MultiEngine" ? {
    MultiEngine: null
  } : value == "Integrated" ? {
    Integrated: null
  } : value;
}
function to_candid_variant_n9(_uploadFile, _downloadFile, value) {
  return value == "FAA" ? {
    FAA: null
  } : value == "Both" ? {
    Both: null
  } : value == "EASA" ? {
    EASA: null
  } : value;
}
function to_candid_vec_n26(_uploadFile, _downloadFile, value) {
  return value.map((x) => to_candid_ProgramType_n6(_uploadFile, _downloadFile, x));
}
function to_candid_vec_n3(_uploadFile, _downloadFile, value) {
  return value.map((x) => to_candid_Program_n4(_uploadFile, _downloadFile, x));
}
function createActor(canisterId, _uploadFile, _downloadFile, options = {}) {
  const agent = options.agent || HttpAgent.createSync({
    ...options.agentOptions
  });
  if (options.agent && options.agentOptions) {
    console.warn("Detected both agent and agentOptions passed to createActor. Ignoring agentOptions and proceeding with the provided agent.");
  }
  const actor = Actor.createActor(idlFactory, {
    agent,
    canisterId,
    ...options.actorOptions
  });
  return new Backend(actor, _uploadFile, _downloadFile, options.processError);
}
function getActor() {
  return useActor(createActor);
}
function useAdminSchools() {
  const { actor, isFetching } = getActor();
  return useQuery({
    queryKey: ["admin-schools"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.listSchools(
        {
          countries: void 0,
          programTypes: void 0,
          minCostUsd: void 0,
          maxCostUsd: void 0,
          minEfficiencyRating: void 0,
          financingAvailable: void 0,
          nameSearch: void 0
        },
        BigInt(1),
        BigInt(100)
      );
      return result.schools;
    },
    enabled: !!actor && !isFetching
  });
}
function useIsAdmin() {
  const { actor, isFetching } = getActor();
  return useQuery({
    queryKey: ["is-admin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
    retry: false
  });
}
function useAddSchool() {
  const { actor } = getActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Not connected");
      return actor.addSchool(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-schools"] });
      queryClient.invalidateQueries({ queryKey: ["schools"] });
    }
  });
}
function useUpdateSchool() {
  const { actor } = getActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, input }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateSchool(id, input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-schools"] });
      queryClient.invalidateQueries({ queryKey: ["schools"] });
    }
  });
}
function useDeleteSchool() {
  const { actor } = getActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteSchool(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-schools"] });
      queryClient.invalidateQueries({ queryKey: ["schools"] });
    }
  });
}
function useSeedSchools() {
  const { actor } = getActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      return actor.seedSchools();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-schools"] });
      queryClient.invalidateQueries({ queryKey: ["schools"] });
    }
  });
}
var ROOT_NAME = "AlertDialog";
var [createAlertDialogContext] = createContextScope(ROOT_NAME, [
  createDialogScope
]);
var useDialogScope = createDialogScope();
var AlertDialog$1 = (props) => {
  const { __scopeAlertDialog, ...alertDialogProps } = props;
  const dialogScope = useDialogScope(__scopeAlertDialog);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root$1, { ...dialogScope, ...alertDialogProps, modal: true });
};
AlertDialog$1.displayName = ROOT_NAME;
var TRIGGER_NAME = "AlertDialogTrigger";
var AlertDialogTrigger = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...triggerProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Trigger, { ...dialogScope, ...triggerProps, ref: forwardedRef });
  }
);
AlertDialogTrigger.displayName = TRIGGER_NAME;
var PORTAL_NAME = "AlertDialogPortal";
var AlertDialogPortal$1 = (props) => {
  const { __scopeAlertDialog, ...portalProps } = props;
  const dialogScope = useDialogScope(__scopeAlertDialog);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal, { ...dialogScope, ...portalProps });
};
AlertDialogPortal$1.displayName = PORTAL_NAME;
var OVERLAY_NAME = "AlertDialogOverlay";
var AlertDialogOverlay$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...overlayProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Overlay, { ...dialogScope, ...overlayProps, ref: forwardedRef });
  }
);
AlertDialogOverlay$1.displayName = OVERLAY_NAME;
var CONTENT_NAME = "AlertDialogContent";
var [AlertDialogContentProvider, useAlertDialogContentContext] = createAlertDialogContext(CONTENT_NAME);
var Slottable = createSlottable("AlertDialogContent");
var AlertDialogContent$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, children, ...contentProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    const contentRef = reactExports.useRef(null);
    const composedRefs = useComposedRefs(forwardedRef, contentRef);
    const cancelRef = reactExports.useRef(null);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      WarningProvider,
      {
        contentName: CONTENT_NAME,
        titleName: TITLE_NAME,
        docsSlug: "alert-dialog",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogContentProvider, { scope: __scopeAlertDialog, cancelRef, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Content,
          {
            role: "alertdialog",
            ...dialogScope,
            ...contentProps,
            ref: composedRefs,
            onOpenAutoFocus: composeEventHandlers(contentProps.onOpenAutoFocus, (event) => {
              var _a2;
              event.preventDefault();
              (_a2 = cancelRef.current) == null ? void 0 : _a2.focus({ preventScroll: true });
            }),
            onPointerDownOutside: (event) => event.preventDefault(),
            onInteractOutside: (event) => event.preventDefault(),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Slottable, { children }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(DescriptionWarning, { contentRef })
            ]
          }
        ) })
      }
    );
  }
);
AlertDialogContent$1.displayName = CONTENT_NAME;
var TITLE_NAME = "AlertDialogTitle";
var AlertDialogTitle$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...titleProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Title, { ...dialogScope, ...titleProps, ref: forwardedRef });
  }
);
AlertDialogTitle$1.displayName = TITLE_NAME;
var DESCRIPTION_NAME = "AlertDialogDescription";
var AlertDialogDescription$1 = reactExports.forwardRef((props, forwardedRef) => {
  const { __scopeAlertDialog, ...descriptionProps } = props;
  const dialogScope = useDialogScope(__scopeAlertDialog);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Description, { ...dialogScope, ...descriptionProps, ref: forwardedRef });
});
AlertDialogDescription$1.displayName = DESCRIPTION_NAME;
var ACTION_NAME = "AlertDialogAction";
var AlertDialogAction$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...actionProps } = props;
    const dialogScope = useDialogScope(__scopeAlertDialog);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Close, { ...dialogScope, ...actionProps, ref: forwardedRef });
  }
);
AlertDialogAction$1.displayName = ACTION_NAME;
var CANCEL_NAME = "AlertDialogCancel";
var AlertDialogCancel$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeAlertDialog, ...cancelProps } = props;
    const { cancelRef } = useAlertDialogContentContext(CANCEL_NAME, __scopeAlertDialog);
    const dialogScope = useDialogScope(__scopeAlertDialog);
    const ref = useComposedRefs(forwardedRef, cancelRef);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Close, { ...dialogScope, ...cancelProps, ref });
  }
);
AlertDialogCancel$1.displayName = CANCEL_NAME;
var DescriptionWarning = ({ contentRef }) => {
  const MESSAGE = `\`${CONTENT_NAME}\` requires a description for the component to be accessible for screen reader users.

You can add a description to the \`${CONTENT_NAME}\` by passing a \`${DESCRIPTION_NAME}\` component as a child, which also benefits sighted users by adding visible context to the dialog.

Alternatively, you can use your own component as a description by assigning it an \`id\` and passing the same value to the \`aria-describedby\` prop in \`${CONTENT_NAME}\`. If the description is confusing or duplicative for sighted users, you can use the \`@radix-ui/react-visually-hidden\` primitive as a wrapper around your description component.

For more information, see https://radix-ui.com/primitives/docs/components/alert-dialog`;
  reactExports.useEffect(() => {
    var _a2;
    const hasDescription = document.getElementById(
      (_a2 = contentRef.current) == null ? void 0 : _a2.getAttribute("aria-describedby")
    );
    if (!hasDescription) console.warn(MESSAGE);
  }, [MESSAGE, contentRef]);
  return null;
};
var Root2 = AlertDialog$1;
var Portal2 = AlertDialogPortal$1;
var Overlay2 = AlertDialogOverlay$1;
var Content2 = AlertDialogContent$1;
var Action = AlertDialogAction$1;
var Cancel = AlertDialogCancel$1;
var Title2 = AlertDialogTitle$1;
var Description2 = AlertDialogDescription$1;
function AlertDialog({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root2, { "data-slot": "alert-dialog", ...props });
}
function AlertDialogPortal({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal2, { "data-slot": "alert-dialog-portal", ...props });
}
function AlertDialogOverlay({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Overlay2,
    {
      "data-slot": "alert-dialog-overlay",
      className: cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      ),
      ...props
    }
  );
}
function AlertDialogContent({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogPortal, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogOverlay, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Content2,
      {
        "data-slot": "alert-dialog-content",
        className: cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg",
          className
        ),
        ...props
      }
    )
  ] });
}
function AlertDialogHeader({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "alert-dialog-header",
      className: cn("flex flex-col gap-2 text-center sm:text-left", className),
      ...props
    }
  );
}
function AlertDialogFooter({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "alert-dialog-footer",
      className: cn(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className
      ),
      ...props
    }
  );
}
function AlertDialogTitle({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Title2,
    {
      "data-slot": "alert-dialog-title",
      className: cn("text-lg font-semibold", className),
      ...props
    }
  );
}
function AlertDialogDescription({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Description2,
    {
      "data-slot": "alert-dialog-description",
      className: cn("text-muted-foreground text-sm", className),
      ...props
    }
  );
}
function AlertDialogAction({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Action,
    {
      className: cn(buttonVariants(), className),
      ...props
    }
  );
}
function AlertDialogCancel({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Cancel,
    {
      className: cn(buttonVariants({ variant: "outline" }), className),
      ...props
    }
  );
}
function DeleteSchoolDialog({
  school,
  isDeleting,
  onConfirm,
  onCancel
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialog, { open: true, onOpenChange: (open) => !open && onCancel(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "admin.delete_school.dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Delete School" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogDescription, { children: [
        "Are you sure you want to delete",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: school.name }),
        "? This action cannot be undone."
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        AlertDialogCancel,
        {
          onClick: onCancel,
          disabled: isDeleting,
          "data-ocid": "admin.delete_school.cancel_button",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        AlertDialogAction,
        {
          onClick: onConfirm,
          disabled: isDeleting,
          className: "bg-destructive text-destructive-foreground hover:bg-destructive/90 gap-2",
          "data-ocid": "admin.delete_school.confirm_button",
          children: [
            isDeleting && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 14, className: "animate-spin" }),
            isDeleting ? "Deleting…" : "Delete School"
          ]
        }
      )
    ] })
  ] }) });
}
function Dialog({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root$1, { "data-slot": "dialog", ...props });
}
function DialogPortal({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal, { "data-slot": "dialog-portal", ...props });
}
function DialogOverlay({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Overlay,
    {
      "data-slot": "dialog-overlay",
      className: cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      ),
      ...props
    }
  );
}
function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogPortal, { "data-slot": "dialog-portal", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogOverlay, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Content,
      {
        "data-slot": "dialog-content",
        className: cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg",
          className
        ),
        ...props,
        children: [
          children,
          showCloseButton && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Close,
            {
              "data-slot": "dialog-close",
              className: "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(X, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      }
    )
  ] });
}
function DialogHeader({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "dialog-header",
      className: cn("flex flex-col gap-2 text-center sm:text-left", className),
      ...props
    }
  );
}
function DialogTitle({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Title,
    {
      "data-slot": "dialog-title",
      className: cn("text-lg leading-none font-semibold", className),
      ...props
    }
  );
}
var SWITCH_NAME = "Switch";
var [createSwitchContext] = createContextScope(SWITCH_NAME);
var [SwitchProvider, useSwitchContext] = createSwitchContext(SWITCH_NAME);
var Switch$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeSwitch,
      name,
      checked: checkedProp,
      defaultChecked,
      required,
      disabled,
      value = "on",
      onCheckedChange,
      form,
      ...switchProps
    } = props;
    const [button, setButton] = reactExports.useState(null);
    const composedRefs = useComposedRefs(forwardedRef, (node) => setButton(node));
    const hasConsumerStoppedPropagationRef = reactExports.useRef(false);
    const isFormControl = button ? form || !!button.closest("form") : true;
    const [checked, setChecked] = useControllableState({
      prop: checkedProp,
      defaultProp: defaultChecked ?? false,
      onChange: onCheckedChange,
      caller: SWITCH_NAME
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(SwitchProvider, { scope: __scopeSwitch, checked, disabled, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Primitive.button,
        {
          type: "button",
          role: "switch",
          "aria-checked": checked,
          "aria-required": required,
          "data-state": getState(checked),
          "data-disabled": disabled ? "" : void 0,
          disabled,
          value,
          ...switchProps,
          ref: composedRefs,
          onClick: composeEventHandlers(props.onClick, (event) => {
            setChecked((prevChecked) => !prevChecked);
            if (isFormControl) {
              hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
              if (!hasConsumerStoppedPropagationRef.current) event.stopPropagation();
            }
          })
        }
      ),
      isFormControl && /* @__PURE__ */ jsxRuntimeExports.jsx(
        SwitchBubbleInput,
        {
          control: button,
          bubbles: !hasConsumerStoppedPropagationRef.current,
          name,
          value,
          checked,
          required,
          disabled,
          form,
          style: { transform: "translateX(-100%)" }
        }
      )
    ] });
  }
);
Switch$1.displayName = SWITCH_NAME;
var THUMB_NAME = "SwitchThumb";
var SwitchThumb = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeSwitch, ...thumbProps } = props;
    const context = useSwitchContext(THUMB_NAME, __scopeSwitch);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.span,
      {
        "data-state": getState(context.checked),
        "data-disabled": context.disabled ? "" : void 0,
        ...thumbProps,
        ref: forwardedRef
      }
    );
  }
);
SwitchThumb.displayName = THUMB_NAME;
var BUBBLE_INPUT_NAME = "SwitchBubbleInput";
var SwitchBubbleInput = reactExports.forwardRef(
  ({
    __scopeSwitch,
    control,
    checked,
    bubbles = true,
    ...props
  }, forwardedRef) => {
    const ref = reactExports.useRef(null);
    const composedRefs = useComposedRefs(ref, forwardedRef);
    const prevChecked = usePrevious(checked);
    const controlSize = useSize(control);
    reactExports.useEffect(() => {
      const input = ref.current;
      if (!input) return;
      const inputProto = window.HTMLInputElement.prototype;
      const descriptor = Object.getOwnPropertyDescriptor(
        inputProto,
        "checked"
      );
      const setChecked = descriptor.set;
      if (prevChecked !== checked && setChecked) {
        const event = new Event("click", { bubbles });
        setChecked.call(input, checked);
        input.dispatchEvent(event);
      }
    }, [prevChecked, checked, bubbles]);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type: "checkbox",
        "aria-hidden": true,
        defaultChecked: checked,
        ...props,
        tabIndex: -1,
        ref: composedRefs,
        style: {
          ...props.style,
          ...controlSize,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0
        }
      }
    );
  }
);
SwitchBubbleInput.displayName = BUBBLE_INPUT_NAME;
function getState(checked) {
  return checked ? "checked" : "unchecked";
}
var Root = Switch$1;
var Thumb = SwitchThumb;
function Switch({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "switch",
      className: cn(
        "peer data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Thumb,
        {
          "data-slot": "switch-thumb",
          className: cn(
            "bg-background dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground pointer-events-none block size-4 rounded-full ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0"
          )
        }
      )
    }
  );
}
function Textarea({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "textarea",
    {
      "data-slot": "textarea",
      className: cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      ),
      ...props
    }
  );
}
function defaultForm() {
  return {
    name: "",
    country: "",
    foundedYear: (/* @__PURE__ */ new Date()).getFullYear().toString(),
    certification: CertificationType.FAA,
    fleetSize: "",
    aircraftTypes: [""],
    programs: [
      {
        id: "prog-1",
        programType: ProgramType.PPL,
        durationWeeks: "",
        costUsd: ""
      }
    ],
    contactEmail: "",
    contactPhone: "",
    efficiencyRating: "4",
    reviewHighlights: [""],
    financingAvailable: false,
    financingDescription: ""
  };
}
function schoolToForm(school) {
  return {
    name: school.name,
    country: school.country,
    foundedYear: String(school.foundedYear),
    certification: school.certification,
    fleetSize: String(school.fleetSize),
    aircraftTypes: school.aircraftTypes.length > 0 ? school.aircraftTypes : [""],
    programs: school.programs.length > 0 ? school.programs.map((p, i) => ({
      id: `prog-existing-${i}`,
      programType: p.programType,
      durationWeeks: String(p.durationWeeks),
      costUsd: String(p.costUsd)
    })) : [
      {
        id: "prog-1",
        programType: ProgramType.PPL,
        durationWeeks: "",
        costUsd: ""
      }
    ],
    contactEmail: school.contactEmail,
    contactPhone: school.contactPhone,
    efficiencyRating: String(school.efficiencyRating),
    reviewHighlights: school.reviewHighlights.length > 0 ? school.reviewHighlights : [""],
    financingAvailable: school.financing.available,
    financingDescription: school.financing.description
  };
}
function SchoolFormModal({
  mode,
  school,
  onClose
}) {
  const [form, setForm] = reactExports.useState(
    mode === "edit" && school ? schoolToForm(school) : defaultForm()
  );
  const [errors, setErrors] = reactExports.useState({});
  const addSchool = useAddSchool();
  const updateSchool = useUpdateSchool();
  const isPending = addSchool.isPending || updateSchool.isPending;
  function update(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: void 0 }));
  }
  function validate() {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "School name is required";
    if (!form.country.trim()) newErrors.country = "Country is required";
    if (!form.foundedYear || Number.isNaN(Number(form.foundedYear)))
      newErrors.foundedYear = "Valid year required";
    if (!form.fleetSize || Number.isNaN(Number(form.fleetSize)) || Number(form.fleetSize) < 1)
      newErrors.fleetSize = "Valid fleet size required";
    if (!form.contactEmail.trim() || !form.contactEmail.includes("@"))
      newErrors.contactEmail = "Valid email required";
    if (!form.contactPhone.trim()) newErrors.contactPhone = "Phone is required";
    const validPrograms = form.programs.filter(
      (p) => p.durationWeeks && p.costUsd && !Number.isNaN(Number(p.durationWeeks)) && !Number.isNaN(Number(p.costUsd))
    );
    if (validPrograms.length === 0)
      newErrors.programs = "At least one complete program is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    const input = {
      name: form.name.trim(),
      country: form.country.trim(),
      foundedYear: BigInt(form.foundedYear),
      certification: form.certification,
      fleetSize: BigInt(form.fleetSize),
      aircraftTypes: form.aircraftTypes.filter((a) => a.trim()),
      programs: form.programs.filter((p) => p.durationWeeks && p.costUsd).map((p) => ({
        programType: p.programType,
        durationWeeks: BigInt(p.durationWeeks),
        costUsd: BigInt(p.costUsd)
      })),
      contactEmail: form.contactEmail.trim(),
      contactPhone: form.contactPhone.trim(),
      efficiencyRating: BigInt(form.efficiencyRating),
      reviewHighlights: form.reviewHighlights.filter((r) => r.trim()),
      financing: {
        available: form.financingAvailable,
        description: form.financingDescription.trim()
      }
    };
    try {
      if (mode === "add") {
        await addSchool.mutateAsync(input);
        ue.success("School added successfully!");
      } else if (school) {
        await updateSchool.mutateAsync({ id: school.id, input });
        ue.success("School updated successfully!");
      }
      onClose();
    } catch (_err) {
      ue.error(
        `Failed to ${mode === "add" ? "add" : "update"} school. Please try again.`
      );
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: true, onOpenChange: (open) => !open && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "max-w-2xl max-h-[90vh] overflow-y-auto",
      "data-ocid": "admin.school_form.dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-xl", children: mode === "add" ? "Add New School" : `Edit: ${school == null ? void 0 : school.name}` }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-6 pt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormSection, { title: "Basic Information", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "School Name", error: errors.name, required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: form.name,
                onChange: (e) => update("name", e.target.value),
                placeholder: "e.g. Embry-Riddle Aeronautical University",
                className: cn(errors.name && "border-destructive"),
                "data-ocid": "admin.school_form.name_input"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Country", error: errors.country, required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: form.country,
                onChange: (e) => update("country", e.target.value),
                placeholder: "e.g. United States",
                className: cn(errors.country && "border-destructive"),
                "data-ocid": "admin.school_form.country_input"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Founded Year", error: errors.foundedYear, required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "number",
                value: form.foundedYear,
                onChange: (e) => update("foundedYear", e.target.value),
                placeholder: "e.g. 1965",
                min: 1900,
                max: (/* @__PURE__ */ new Date()).getFullYear(),
                className: cn(errors.foundedYear && "border-destructive"),
                "data-ocid": "admin.school_form.founded_year_input"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Fleet Size", error: errors.fleetSize, required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "number",
                value: form.fleetSize,
                onChange: (e) => update("fleetSize", e.target.value),
                placeholder: "e.g. 45",
                min: 1,
                className: cn(errors.fleetSize && "border-destructive"),
                "data-ocid": "admin.school_form.fleet_size_input"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Certification Type", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: form.certification,
                onValueChange: (v) => update("certification", v),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "admin.school_form.certification_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: Object.values(CertificationType).map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, children: c }, c)) })
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Efficiency Rating (1–5)", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: form.efficiencyRating,
                onValueChange: (v) => update("efficiencyRating", v),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "admin.school_form.rating_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: ["1", "2", "3", "4", "5"].map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: r, children: [
                    "★".repeat(Number(r)),
                    " ",
                    r,
                    "/5"
                  ] }, r)) })
                ]
              }
            ) })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormSection, { title: "Contact Details", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Email", error: errors.contactEmail, required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "email",
                value: form.contactEmail,
                onChange: (e) => update("contactEmail", e.target.value),
                placeholder: "admissions@school.edu",
                className: cn(errors.contactEmail && "border-destructive"),
                "data-ocid": "admin.school_form.email_input"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Phone", error: errors.contactPhone, required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "tel",
                value: form.contactPhone,
                onChange: (e) => update("contactPhone", e.target.value),
                placeholder: "+1 (555) 000-0000",
                className: cn(errors.contactPhone && "border-destructive"),
                "data-ocid": "admin.school_form.phone_input"
              }
            ) })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormSection, { title: "Aircraft Types", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            MultiInput,
            {
              values: form.aircraftTypes,
              onChange: (v) => update("aircraftTypes", v),
              placeholder: "e.g. Cessna 172",
              addLabel: "Add aircraft",
              ocidPrefix: "admin.school_form.aircraft"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormSection, { title: "Programs", error: errors.programs, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            form.programs.map((prog, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "grid grid-cols-[1fr_1fr_1fr_auto] gap-2 items-end",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: idx === 0 ? "Program Type" : void 0, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Select,
                    {
                      value: prog.programType,
                      onValueChange: (v) => {
                        const updated = form.programs.map(
                          (p) => p.id === prog.id ? { ...p, programType: v } : p
                        );
                        update("programs", updated);
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          SelectTrigger,
                          {
                            className: "text-sm",
                            "data-ocid": `admin.school_form.program_type_select.${idx + 1}`,
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: Object.values(ProgramType).map((pt) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: pt, children: pt }, pt)) })
                      ]
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: idx === 0 ? "Duration (weeks)" : void 0, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      type: "number",
                      value: prog.durationWeeks,
                      onChange: (e) => {
                        const updated = form.programs.map(
                          (p) => p.id === prog.id ? { ...p, durationWeeks: e.target.value } : p
                        );
                        update("programs", updated);
                      },
                      placeholder: "Weeks",
                      min: 1,
                      "data-ocid": `admin.school_form.program_duration_input.${idx + 1}`
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: idx === 0 ? "Cost (USD)" : void 0, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      type: "number",
                      value: prog.costUsd,
                      onChange: (e) => {
                        const updated = form.programs.map(
                          (p) => p.id === prog.id ? { ...p, costUsd: e.target.value } : p
                        );
                        update("programs", updated);
                      },
                      placeholder: "Cost",
                      min: 0,
                      "data-ocid": `admin.school_form.program_cost_input.${idx + 1}`
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: idx === 0 ? "pb-0" : "", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      variant: "ghost",
                      size: "sm",
                      className: "h-9 w-9 p-0 text-muted-foreground hover:text-destructive",
                      onClick: () => {
                        if (form.programs.length > 1) {
                          update(
                            "programs",
                            form.programs.filter((p) => p.id !== prog.id)
                          );
                        }
                      },
                      disabled: form.programs.length <= 1,
                      "aria-label": "Remove program",
                      "data-ocid": `admin.school_form.remove_program_button.${idx + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { size: 14 })
                    }
                  ) })
                ]
              },
              prog.id
            )),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                className: "gap-1.5 text-xs",
                onClick: () => update("programs", [
                  ...form.programs,
                  {
                    id: `prog-new-${Date.now()}`,
                    programType: ProgramType.PPL,
                    durationWeeks: "",
                    costUsd: ""
                  }
                ]),
                "data-ocid": "admin.school_form.add_program_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 12 }),
                  " Add Program"
                ]
              }
            )
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormSection, { title: "Review Highlights", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            MultiInput,
            {
              values: form.reviewHighlights,
              onChange: (v) => update("reviewHighlights", v),
              placeholder: "e.g. Outstanding completion rates — 94% graduate on schedule",
              addLabel: "Add highlight",
              multiline: true,
              ocidPrefix: "admin.school_form.highlight"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormSection, { title: "Financing", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Switch,
                {
                  id: "financing-toggle",
                  checked: form.financingAvailable,
                  onCheckedChange: (v) => update("financingAvailable", v),
                  "data-ocid": "admin.school_form.financing_toggle"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "financing-toggle", className: "cursor-pointer", children: "Financing available for students" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Financing Description", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                value: form.financingDescription,
                onChange: (e) => update("financingDescription", e.target.value),
                placeholder: "Describe the financing options available to students…",
                rows: 3,
                "data-ocid": "admin.school_form.financing_description_input"
              }
            ) })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-3 pt-2 border-t border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: onClose,
                disabled: isPending,
                "data-ocid": "admin.school_form.cancel_button",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "submit",
                disabled: isPending,
                className: "gap-2 min-w-[120px]",
                "data-ocid": "admin.school_form.submit_button",
                children: [
                  isPending && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 14, className: "animate-spin" }),
                  isPending ? mode === "add" ? "Adding…" : "Saving…" : mode === "add" ? "Add School" : "Save Changes"
                ]
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
function FormSection({
  title,
  children,
  error
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border" })
    ] }),
    children,
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", role: "alert", children: error })
  ] });
}
function Field({
  label,
  children,
  error,
  required
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
    label && /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-sm font-medium text-foreground", children: [
      label,
      required && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive ml-0.5", children: "*" })
    ] }),
    children,
    error && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "p",
      {
        className: "text-xs text-destructive",
        role: "alert",
        "data-ocid": "form.field_error",
        children: error
      }
    )
  ] });
}
function MultiInput({
  values,
  onChange,
  placeholder,
  addLabel,
  multiline = false,
  ocidPrefix
}) {
  const [items, setItems] = reactExports.useState(
    () => values.map((v, i) => ({
      id: `${ocidPrefix}-${Date.now()}-${i}`,
      value: v
    }))
  );
  const syncUp = (updated) => {
    setItems(updated);
    onChange(updated.map((x) => x.value));
  };
  const handleChange = (id, val) => {
    syncUp(
      items.map((item) => item.id === id ? { ...item, value: val } : item)
    );
  };
  const handleRemove = (id) => {
    if (items.length > 1) {
      syncUp(items.filter((item) => item.id !== id));
    }
  };
  const handleAdd = () => {
    syncUp([...items, { id: `${ocidPrefix}-${Date.now()}-new`, value: "" }]);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
    items.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2", children: [
      multiline ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        Textarea,
        {
          value: item.value,
          onChange: (e) => handleChange(item.id, e.target.value),
          placeholder,
          rows: 2,
          className: "flex-1 text-sm resize-none",
          "data-ocid": `${ocidPrefix}_input.${idx + 1}`
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          value: item.value,
          onChange: (e) => handleChange(item.id, e.target.value),
          placeholder,
          className: "flex-1 text-sm",
          "data-ocid": `${ocidPrefix}_input.${idx + 1}`
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: "ghost",
          size: "sm",
          className: "h-9 w-9 p-0 text-muted-foreground hover:text-destructive shrink-0 mt-0",
          onClick: () => handleRemove(item.id),
          disabled: items.length <= 1,
          "aria-label": "Remove item",
          "data-ocid": `${ocidPrefix}_remove_button.${idx + 1}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 14 })
        }
      )
    ] }, item.id)),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        type: "button",
        variant: "outline",
        size: "sm",
        className: "gap-1.5 text-xs",
        onClick: handleAdd,
        "data-ocid": `${ocidPrefix}_add_button`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 12 }),
          " ",
          addLabel
        ]
      }
    )
  ] });
}
function SchoolsTable({
  schools,
  isLoading,
  onEdit,
  onDelete
}) {
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "bg-card border border-border rounded-xl overflow-hidden",
        "data-ocid": "admin.schools.loading_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: Array.from({ length: 5 }, (_, i) => `skel-${i}`).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 px-6 py-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-48" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24 ml-auto" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-16" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-20" })
        ] }, k)) })
      }
    );
  }
  if (schools.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border rounded-xl flex flex-col items-center justify-center py-16 text-center",
        "data-ocid": "admin.schools.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { size: 20, className: "text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground mb-1", children: "No schools yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-4", children: 'Add a school manually or use the "Seed Sample Data" button to get started.' })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card border border-border rounded-xl overflow-hidden",
      "data-ocid": "admin.schools.table",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden md:block overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/40", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-6 py-3 font-medium text-muted-foreground", children: "#" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground", children: "School" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground", children: "Country" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground", children: "Certification" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center px-4 py-3 font-medium text-muted-foreground", children: "Rating" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-6 py-3 font-medium text-muted-foreground", children: "Actions" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: schools.map((school, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              className: "hover:bg-muted/20 transition-colors",
              "data-ocid": `admin.schools.item.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-6 py-4 text-muted-foreground tabular-nums", children: idx + 1 }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium text-foreground truncate max-w-[280px]", children: school.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground mt-0.5", children: [
                    "Est. ",
                    String(school.foundedYear),
                    " · Fleet:",
                    " ",
                    String(school.fleetSize),
                    " aircraft"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-4 text-muted-foreground", children: school.country }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs", children: school.certification }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RatingDisplay, { rating: Number(school.efficiencyRating) }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-6 py-4 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "ghost",
                      size: "sm",
                      onClick: () => onEdit(school),
                      className: "h-8 w-8 p-0 text-muted-foreground hover:text-foreground",
                      "aria-label": `Edit ${school.name}`,
                      "data-ocid": `admin.schools.edit_button.${idx + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { size: 14 })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "ghost",
                      size: "sm",
                      onClick: () => onDelete(school),
                      className: "h-8 w-8 p-0 text-muted-foreground hover:text-destructive",
                      "aria-label": `Delete ${school.name}`,
                      "data-ocid": `admin.schools.delete_button.${idx + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 14 })
                    }
                  )
                ] }) })
              ]
            },
            String(school.id)
          )) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:hidden divide-y divide-border", children: schools.map((school, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "px-4 py-4 space-y-2",
            "data-ocid": `admin.schools.item.${idx + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground truncate", children: school.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: school.country })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(RatingDisplay, { rating: Number(school.efficiencyRating) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs", children: school.certification }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      variant: "ghost",
                      size: "sm",
                      onClick: () => onEdit(school),
                      className: "h-7 px-2 text-xs gap-1 text-muted-foreground hover:text-foreground",
                      "data-ocid": `admin.schools.edit_button.${idx + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { size: 12 }),
                        " Edit"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      variant: "ghost",
                      size: "sm",
                      onClick: () => onDelete(school),
                      className: "h-7 px-2 text-xs gap-1 text-muted-foreground hover:text-destructive",
                      "data-ocid": `admin.schools.delete_button.${idx + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 12 }),
                        " Delete"
                      ]
                    }
                  )
                ] })
              ] })
            ]
          },
          String(school.id)
        )) })
      ]
    }
  );
}
function RatingDisplay({ rating }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: "inline-flex items-center gap-0.5",
      "aria-label": `Rating: ${rating}/5`,
      children: Array.from({ length: 5 }, (_, i) => `star-pos-${i + 1}`).map((k, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Star,
        {
          size: 12,
          className: cn(
            i < rating ? "fill-accent text-accent" : "fill-muted text-muted-foreground/30"
          )
        },
        k
      ))
    }
  );
}
function AdminPage() {
  const { isAuthenticated, isInitializing, isLoggingIn, login, clear } = useInternetIdentity();
  const queryClient = useQueryClient();
  const { data: isAdmin, isLoading: adminLoading } = useIsAdmin();
  const handleLogout = () => {
    clear();
    queryClient.clear();
  };
  if (isInitializing) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLoadingScreen, {});
  }
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(LoginPrompt, { onLogin: login, isLoggingIn });
  }
  if (adminLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLoadingScreen, {});
  }
  if (!isAdmin) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(AccessDenied, { onLogout: handleLogout });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminDashboard, { onLogout: handleLogout });
}
function AdminLoadingScreen() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "flex-1 flex items-center justify-center py-24",
      "data-ocid": "admin.loading_state",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl sky-gradient flex items-center justify-center mx-auto shadow-md", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 24, className: "text-white" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-40 mx-auto" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-56 mx-auto" })
        ] })
      ] })
    }
  );
}
function LoginPrompt({
  onLogin,
  isLoggingIn
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "flex-1 flex items-center justify-center py-24 px-4",
      "data-ocid": "admin.login_prompt",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md w-full text-center space-y-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-2xl sky-gradient flex items-center justify-center mx-auto shadow-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plane, { size: 36, className: "text-white rotate-45" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-display font-bold text-foreground", children: "Admin Portal" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg", children: "Manage flying schools, programs, and content for SkySchool Finder." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-8 shadow-sm space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 justify-center text-muted-foreground text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 16 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Administrator access required" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "lg",
              className: "w-full gap-2",
              onClick: onLogin,
              disabled: isLoggingIn,
              "data-ocid": "admin.login_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { size: 18 }),
                isLoggingIn ? "Opening Internet Identity…" : "Sign in with Internet Identity"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "The first user to sign in is automatically granted admin access." })
        ] })
      ] })
    }
  );
}
function AccessDenied({ onLogout }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "flex-1 flex items-center justify-center py-24 px-4",
      "data-ocid": "admin.access_denied",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md w-full text-center space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 28, className: "text-destructive" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-display font-bold text-foreground", children: "Access Denied" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Your account does not have administrator privileges." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            onClick: onLogout,
            className: "gap-2",
            "data-ocid": "admin.logout_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { size: 16 }),
              "Sign out"
            ]
          }
        )
      ] })
    }
  );
}
function AdminDashboard({ onLogout }) {
  const { data: schools, isLoading, error } = useAdminSchools();
  const deleteSchool = useDeleteSchool();
  const seedSchools = useSeedSchools();
  const [showAddModal, setShowAddModal] = reactExports.useState(false);
  const [editingSchool, setEditingSchool] = reactExports.useState(null);
  const [deletingSchool, setDeletingSchool] = reactExports.useState(null);
  const handleSeedSchools = async () => {
    try {
      await seedSchools.mutateAsync();
      ue.success("Sample schools seeded successfully!");
    } catch (_err) {
      ue.error("Failed to seed schools. Please try again.");
    }
  };
  const handleDeleteConfirm = async () => {
    if (!deletingSchool) return;
    try {
      await deleteSchool.mutateAsync(deletingSchool.id);
      ue.success(`"${deletingSchool.name}" deleted successfully.`);
      setDeletingSchool(null);
    } catch (_err) {
      ue.error("Failed to delete school. Please try again.");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 bg-background", "data-ocid": "admin.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border px-4 sm:px-6 lg:px-8 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto flex items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 16, className: "text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-lg text-foreground leading-none", children: "Admin Dashboard" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Manage flying schools" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "hidden sm:inline-flex", children: "Admin" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          onClick: onLogout,
          className: "gap-1.5",
          "data-ocid": "admin.logout_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { size: 14 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Sign out" })
          ]
        }
      ) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: isLoading ? "Loading schools…" : `${(schools == null ? void 0 : schools.length) ?? 0} school${((schools == null ? void 0 : schools.length) ?? 0) !== 1 ? "s" : ""} in database` }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: handleSeedSchools,
              disabled: seedSchools.isPending,
              className: "gap-1.5",
              "data-ocid": "admin.seed_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Database, { size: 14 }),
                seedSchools.isPending ? "Seeding…" : "Seed Sample Data"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              onClick: () => setShowAddModal(true),
              className: "gap-1.5",
              "data-ocid": "admin.add_school_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14 }),
                "Add School"
              ]
            }
          )
        ] })
      ] }),
      error ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-destructive/5 border border-destructive/20 rounded-xl p-6 text-center",
          "data-ocid": "admin.error_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              TriangleAlert,
              {
                size: 24,
                className: "text-destructive mx-auto mb-2"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive font-medium", children: "Failed to load schools" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Check your connection and try again." })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        SchoolsTable,
        {
          schools: schools ?? [],
          isLoading,
          onEdit: setEditingSchool,
          onDelete: setDeletingSchool
        }
      )
    ] }),
    showAddModal && /* @__PURE__ */ jsxRuntimeExports.jsx(SchoolFormModal, { mode: "add", onClose: () => setShowAddModal(false) }),
    editingSchool && /* @__PURE__ */ jsxRuntimeExports.jsx(
      SchoolFormModal,
      {
        mode: "edit",
        school: editingSchool,
        onClose: () => setEditingSchool(null)
      }
    ),
    deletingSchool && /* @__PURE__ */ jsxRuntimeExports.jsx(
      DeleteSchoolDialog,
      {
        school: deletingSchool,
        isDeleting: deleteSchool.isPending,
        onConfirm: handleDeleteConfirm,
        onCancel: () => setDeletingSchool(null)
      }
    )
  ] });
}
export {
  AdminPage as default
};
