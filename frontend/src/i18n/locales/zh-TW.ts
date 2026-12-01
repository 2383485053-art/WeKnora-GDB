import common from './zh-TW/common.ts'
import auth from './zh-TW/auth.ts'
import chat from './zh-TW/chat.ts'
import agent from './zh-TW/agent.ts'
import knowledge from './zh-TW/knowledge.ts'
import datasource from './zh-TW/datasource.ts'
import model from './zh-TW/model.ts'
import settings from './zh-TW/settings.ts'
import system from './zh-TW/system.ts'

const messages = structuredClone({
  ...common,
  ...auth,
  ...chat,
  ...agent,
  ...knowledge,
  ...datasource,
  ...model,
  ...settings,
  ...system,
})

// Only apply the display brand to these labels; protocol and CLI identifiers stay literal.
function brandLabels<K extends string>(section: Record<K, string>, ...keys: K[]) {
  for (const key of keys) {
    section[key] = section[key].replaceAll('WeKnoraCloud', 'GoldenDB FAQ Cloud').replaceAll('WeKnora', 'GoldenDB FAQ')
  }
}

brandLabels(messages.agentStream.hostApproval, 'titleDenied')
brandLabels(messages.assistant.help, 'title')
brandLabels(messages.assistant.settingsPages['integration-claw'], 'description', 'q1')
brandLabels(messages.assistant.settingsPages['integration-cli'], 'q1')
brandLabels(messages.assistant.settingsPages['integration-mcpserver'], 'description', 'q1')
brandLabels(messages.assistant.settingsPages.weknoracloud, 'description', 'q1')
brandLabels(messages.assistant.starters, 'formats', 'gettingStarted')
brandLabels(messages.assistant, 'title', 'welcomeDesc')
brandLabels(messages.auth, 'firstTime', 'registerSubtitle')
brandLabels(messages.automation, 'addHint', 'description')
brandLabels(messages.automation.editor.sections.basic, 'desc')
brandLabels(messages.embedPublish, 'originsHint', 'webhookUrlDesc')
brandLabels(messages.envVarSettings, 'description')
brandLabels(messages.envVarSettings.host, 'description')
brandLabels(messages.integrations.api, 'capabilityManageModelsHint', 'hmacSecretDesc', 'signedFlowDetail')
brandLabels(messages.integrations.chrome.steps.port, 'desc')
brandLabels(messages.integrations.chrome, 'subtitle')
brandLabels(messages.integrations.claw, 'installCtaHint', 'subtitle', 'title')
brandLabels(messages.integrations.cli, 'title')
brandLabels(messages.kbSettings.parser.engines.weknoracloud, 'desc', 'name')
brandLabels(messages.knowledgeEditor.activity, 'viaAssistant')
brandLabels(messages.newUserGuide.steps.assistant, 'desc', 'title')
brandLabels(messages.newUserGuide.steps.knowledge, 'desc')
brandLabels(messages.newUserGuide.steps.welcome, 'title')
brandLabels(
  messages.settings.sandbox,
  'cubeDnsServersHelp',
  'desktopTemplateProvisioning',
  'dockerHostRisk',
  'dockerIdleTtlHelp',
  'dockerTlsCertPathHelp',
  'replaceDesktopTemplateConfirm',
  'replaceStandardTemplateConfirm',
  'standardTemplateProvisioning',
  'templateUntaggedHint',
  'weknoraDesktopTemplate',
  'weknoraDockerImage',
  'weknoraStandardTemplate',
  'weknoraTemplateDescription',
  'weknoraTemplateOverview',
  'weknoraTemplateTitle',
)
brandLabels(messages.settings.weknoraCloud.addModelsDisplayName, 'chat', 'embedding', 'rerank', 'vllm')
brandLabels(
  messages.settings.weknoraCloud,
  'appIdDesc',
  'appSecretDesc',
  'credentialConfigured',
  'credentialUnconfigured',
  'description',
  'expired',
  'modelHintConfigured',
  'title',
  'usageSteps',
)
brandLabels(messages.settings.weknoraCloud.modelsSection, 'descReady')

messages.createChat.title = 'Hi，我是GoldenDB FAQ，為你解答關於goldendb的一切'

export default messages
