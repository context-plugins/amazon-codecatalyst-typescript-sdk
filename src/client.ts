import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { AccessTokens } from "./resources/access-tokens.js";
import { Devenvironments } from "./resources/devenvironments.js";
import { Operations } from "./resources/operations.js";
import { Session } from "./resources/session.js";
import { Spaces } from "./resources/spaces.js";
import { UserDetails } from "./resources/user-details.js";
import { Workflowruns } from "./resources/workflowruns.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Amazon CodeCatalyst. 3 operation(s).
 */
export class AmazonCodecatalystClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #accessTokens?: AccessTokens;
  #devenvironments?: Devenvironments;
  #operations?: Operations;
  #session?: Session;
  #spaces?: Spaces;
  #userDetails?: UserDetails;
  #workflowruns?: Workflowruns;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_CODECATALYST_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonCodecatalystClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get accessTokens(): AccessTokens {
    return (this.#accessTokens ??= new AccessTokens(this.#rawClient, this.#servers, this.#auth));
  }

  get devenvironments(): Devenvironments {
    return (this.#devenvironments ??= new Devenvironments(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get session(): Session {
    return (this.#session ??= new Session(this.#rawClient, this.#servers, this.#auth));
  }

  get spaces(): Spaces {
    return (this.#spaces ??= new Spaces(this.#rawClient, this.#servers, this.#auth));
  }

  get userDetails(): UserDetails {
    return (this.#userDetails ??= new UserDetails(this.#rawClient, this.#servers, this.#auth));
  }

  get workflowruns(): Workflowruns {
    return (this.#workflowruns ??= new Workflowruns(this.#rawClient, this.#servers, this.#auth));
  }
}
