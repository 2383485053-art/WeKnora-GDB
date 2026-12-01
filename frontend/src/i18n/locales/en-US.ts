import common from './en-US/common.ts'
import auth from './en-US/auth.ts'
import chat from './en-US/chat.ts'
import agent from './en-US/agent.ts'
import knowledge from './en-US/knowledge.ts'
import datasource from './en-US/datasource.ts'
import model from './en-US/model.ts'
import settings from './en-US/settings.ts'
import system from './en-US/system.ts'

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
brandLabels(messages.createChat, 'title')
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
brandLabels(messages.settings.sandbox.backendDescriptions, 'docker')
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
  'templateLoadHint',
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

export default messages
