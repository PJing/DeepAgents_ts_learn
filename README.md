<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">一个渐进式的 <a href="http://nodejs.org" target="_blank">Node.js</a> 框架，用于构建高效、可扩展的服务端应用。</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM 版本" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="包许可证" /></a>
<a href="https://www.npmjs.com/~nestjscommon" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM 下载量" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Open Collective 上的支持者" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Open Collective 上的赞助商" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="通过 PayPal 捐赠我们"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="在 Open Collective 上支持我们"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="在 Twitter 上关注我们"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## 简介

[Nest](https://github.com/nestjs/nest) 框架 TypeScript 入门仓库。

## 项目安装

```bash
$ npm install
```

## 编译并运行项目

```bash
# 开发模式
$ npm run start

# 监听模式
$ npm run start:dev

# 生产模式
$ npm run start:prod
```

## 运行测试

```bash
# 单元测试
$ npm run test

# 端到端（e2e）测试
$ npm run test:e2e

# 测试覆盖率
$ npm run test:cov
```

## 部署

当你准备将 NestJS 应用部署到生产环境时，可以采取一些关键步骤来确保它尽可能高效地运行。更多信息请查看[部署文档](https://docs.nestjs.com/deployment)。

如果你正在寻找一个云平台来部署 NestJS 应用，可以了解一下 [Mau](https://mau.nestjs.com)——我们官方的 NestJS 应用 AWS 部署平台。Mau 让部署变得简单快捷，只需几个简单的步骤：

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

借助 Mau，只需点击几下即可部署应用，让你可以专注于构建功能，而无需管理基础设施。

## 可观测性

在生产应用中，可观测性对于了解系统运行状况、及早发现问题以及保持稳定性能至关重要。

[NestJS Observe](https://observe.nestjs.com) 会自动为你的 NestJS 应用埋点，只需极少的配置即可让你深入洞察系统状况：

- **分布式追踪：** 跨服务跟踪请求，了解它们在系统中的流转过程。
- **瀑布分析：** 可视化请求的执行过程，定位慢操作、瓶颈和意外延迟。
- **性能分析：** 实时分析应用性能，快速定位需要优化的地方。
- **指标：** 跟踪关键的应用和基础设施指标，了解系统健康状况和性能趋势。
- **日志：** 集中管理日志，并与链路追踪及其他遥测数据关联，让调试更轻松。
- **错误跟踪：** 快速发现错误，并结合上下文排查其根本原因。
- **SLA 监控：** 跟踪服务等级目标（SLO），及时发现应用接近或超出既定阈值的情况。
- **告警与通知：** 针对严重错误、性能下降、SLA 违约及其他异常设置告警，让团队能够快速响应。

要将它添加到本项目，请运行以下命令，并在 [observe.nestjs.com/link](https://observe.nestjs.com/link) 上批准它打印的代码——如果没有账号，可以先免费注册：

```bash
$ npx @nestjs/observe link
```

它会安装 `@nestjs/observe`，将其接入 `AppModule` 和 `main.ts`，并把应用密钥（app key）和密钥（secret）写入 `.env`，之后每个 `nest start` 脚本（`start`、`start:dev`、`start:debug`）都会加载它。在生产环境中，请改为设置环境变量 `OBSERVE_APP_KEY` 和 `OBSERVE_APP_SECRET`。

也可以手动完成：

```bash
$ npm install @nestjs/observe
```

然后按照[设置指南](https://docs.nestjs.com/observability/sdk)操作——只需一次导入和一个应用密钥。

免费方案无需填写付款信息，每月包含 30 万个事件。你也可以先浏览[在线演示](https://www.observe-demo.nestjs.com/dashboard)——无需安装任何东西，即可查看基于繁忙服务数据的完整仪表盘。

## 资源

以下资源在 NestJS 开发中可能会派上用场：

- 访问 [NestJS 文档](https://docs.nestjs.com)，了解更多关于该框架的内容。
- 如有疑问或需要支持，请访问我们的 [Discord 频道](https://discord.gg/G7Qnnhy)。
- 想深入学习并获得更多实战经验，请查看我们的官方视频[课程](https://courses.nestjs.com/)。
- 借助 [NestJS Mau](https://mau.nestjs.com)，只需点击几下即可将应用部署到 AWS。
- 使用 [NestJS Observe](https://observe.nestjs.com) 自动为应用埋点。轻松实现分布式追踪、指标和日志，为你的 NestJS 应用提供错误跟踪和性能监控。
- 使用 [NestJS Devtools](https://devtools.nestjs.com) 可视化应用依赖图，并实时与 NestJS 应用交互。
- 项目需要帮助（兼职到全职）？请查看我们的官方[企业支持](https://enterprise.nestjs.com)。
- 想及时获取最新动态，请在 [X](https://x.com/nestframework) 和 [LinkedIn](https://linkedin.com/company/nestjs) 上关注我们。
- 正在找工作，或有职位要招聘？请查看我们的官方[招聘板](https://jobs.nestjs.com)。

## 支持

Nest 是一个采用 MIT 许可的开源项目。它的发展离不开赞助商和众多支持者的帮助。如果你想加入他们，请[在这里了解更多](https://docs.nestjs.com/support)。

## 保持联系

- 作者 - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- 官网 - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## 许可证

Nest 采用 [MIT 许可证](https://github.com/nestjs/nest/blob/master/LICENSE)。
